import { z } from "zod";
import { ORPCError } from "@orpc/server";
import { eq, lt, desc, sql } from "drizzle-orm";
import { createHmac } from "node:crypto";
import { base } from "../__core/app";
import { staff } from "../middleware/staff";
import { publicFormOrigins } from "../public-form-origins";
import { db } from "../database";
import {
  inquiries as table,
  rateLimits,
  formTickets,
} from "../database/schema";
import { getContent } from "./content";

async function limit(key: string, maximum: number) {
  const now = Date.now();
  const [row] = await db
    .insert(rateLimits)
    .values({ key, count: 1, expiresAt: now + 900000 })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        count: sql`case when ${rateLimits.expiresAt} < ${now} then 1 else ${rateLimits.count} + 1 end`,
        expiresAt: sql`case when ${rateLimits.expiresAt} < ${now} then ${now + 900000} else ${rateLimits.expiresAt} end`,
      },
    })
    .returning();
  if (row.count > maximum)
    throw new ORPCError("TOO_MANY_REQUESTS", {
      message: "Too many requests. Please try again in 15 minutes.",
    });
}
const publicForm = base.use(async ({ context, next }) => {
  const origin = context.headers.get("origin");
  if (origin && !publicFormOrigins().includes(origin))
    throw new ORPCError("FORBIDDEN");
  return next();
});
const fields = z.object({
  name: z.string().trim().min(2).max(100),
  email: z
    .email()
    .max(254)
    .transform((s) => s.toLowerCase()),
  phone: z.string().trim().max(40).optional(),
  company: z.string().trim().min(2).max(160),
  jobTitle: z.string().trim().max(100).optional(),
  service: z.string().min(1).max(140),
  challenge: z.string().trim().min(20).max(5000),
  consent: z.literal(true),
  consentText: z.string().max(1000),
  source: z.enum(["contact", "privacy"]),
  website: z.string().max(100),
  token: z.string().uuid(),
});
export const inquiries = {
  ticket: publicForm.handler(async () => {
    await limit("ticket-global", 200);
    await db
      .delete(formTickets)
      .where(lt(formTickets.createdAt, Date.now() - 3600000));
    await db
      .delete(rateLimits)
      .where(lt(rateLimits.expiresAt, Date.now() - 3600000));
    const token = crypto.randomUUID();
    await db.insert(formTickets).values({ token, createdAt: Date.now() });
    return { token };
  }),
  submit: publicForm.input(fields).handler(async ({ input }) => {
    if (input.website)
      throw new ORPCError("BAD_REQUEST", {
        message: "Unable to accept this request.",
      });
    const [ticket] = await db
      .delete(formTickets)
      .where(eq(formTickets.token, input.token))
      .returning();
    if (
      !ticket ||
      Date.now() - ticket.createdAt < 2500 ||
      Date.now() - ticket.createdAt > 3600000
    )
      throw new ORPCError("BAD_REQUEST", {
        message:
          "Your form session expired or was submitted too quickly. Reload and try again.",
      });
    const key = createHmac("sha256", process.env.BETTER_AUTH_SECRET!)
      .update(input.email)
      .digest("hex");
    await limit("submit-global", 100);
    await limit(`email:${key}`, 3);
    const current = await getContent();
    if (input.consentText !== current.privacy.consent)
      throw new ORPCError("BAD_REQUEST", {
        message:
          "The privacy notice changed. Reload and review it before submitting.",
      });
    if (
      ![
        ...current.services.map((s) => s.title),
        "Not sure yet",
        "Privacy request",
      ].includes(input.service)
    )
      throw new ORPCError("BAD_REQUEST");
    const id = crypto.randomUUID();
    await db
      .insert(table)
      .values({
        id,
        name: input.name,
        email: input.email,
        phone: input.phone,
        company: input.company,
        jobTitle: input.jobTitle,
        service: input.service,
        challenge: input.challenge,
        consent: true,
        consentText: input.consentText,
        source: input.source,
        createdAt: Date.now(),
      });
    return {
      id,
      message:
        "Your inquiry has been securely saved. No email confirmation is sent.",
    };
  }),
  list: staff.handler(() =>
    db.select().from(table).orderBy(desc(table.createdAt)).limit(1000),
  ),
  access: staff.handler(({ context }) => ({
    email: context.user.email,
    retentionDays: retentionDays(),
  })),
  status: staff
    .input(
      z.object({
        id: z.string().uuid(),
        status: z.enum(["new", "reviewed", "closed"]),
      }),
    )
    .handler(async ({ input }) => {
      await db
        .update(table)
        .set({ status: input.status })
        .where(eq(table.id, input.id));
      return { saved: true };
    }),
  delete: staff
    .input(z.object({ id: z.string().uuid() }))
    .handler(async ({ input }) => {
      await db.delete(table).where(eq(table.id, input.id));
      return { deleted: true };
    }),
  purge: staff.handler(async () => {
    const deleted = await db
      .delete(table)
      .where(lt(table.createdAt, Date.now() - retentionDays() * 86400000))
      .returning({ id: table.id });
    return { deleted: deleted.length };
  }),
  export: staff.handler(async () => {
    const rows = await db.select().from(table).orderBy(desc(table.createdAt));
    const cols = [
      "id",
      "name",
      "email",
      "phone",
      "company",
      "jobTitle",
      "service",
      "challenge",
      "consent",
      "consentText",
      "createdAt",
      "source",
      "status",
    ] as const;
    const cell = (v: unknown) => {
      let s = String(v ?? "");
      if (/^[\s]*[=+@-]/.test(s)) s = "'" + s;
      return '"' + s.replaceAll('"', '""') + '"';
    };
    return {
      csv: [
        cols.join(","),
        ...rows.map((r) => cols.map((k) => cell(r[k])).join(",")),
      ].join("\r\n"),
    };
  }),
};
function retentionDays() {
  const n = Number(process.env.INQUIRY_RETENTION_DAYS ?? 365);
  return Number.isFinite(n) && n >= 1 && n <= 3650 ? n : 365;
}
