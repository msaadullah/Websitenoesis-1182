import { z } from "zod";
import { eq } from "drizzle-orm";
import { base } from "../__core/app";
import { staff } from "../middleware/staff";
import { db } from "../database";
import { content as contentTable } from "../database/schema";
import { defaultContent, type SiteContent } from "../../shared/content";

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .max(100);
const service = z.object({
  slug,
  title: z.string().min(3).max(120),
  short: z.string().max(180),
  description: z.string().max(500),
  category: z.string().max(60),
  body: z.string().min(20).max(15000),
  deliverables: z.string().max(1000),
});
const article = z.object({
  slug,
  title: z.string().min(3).max(150),
  category: z.string().max(60),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  readTime: z.string().max(30),
  excerpt: z.string().max(500),
  body: z.string().min(20).max(30000),
});
export const contentSchema = z
  .object({
    services: z.array(service).min(1).max(20),
    articles: z.array(article).max(100),
    privacy: z.object({
      title: z.string().max(120),
      consent: z.string().min(20).max(1000),
      body: z.string().min(20).max(20000),
    }),
  })
  .refine(
    (v) =>
      new Set(v.services.map((s) => s.slug)).size === v.services.length &&
      new Set(v.articles.map((a) => a.slug)).size === v.articles.length,
    "Slugs must be unique.",
  );
export async function getContent(): Promise<SiteContent> {
  const [row] = await db
    .select()
    .from(contentTable)
    .where(eq(contentTable.key, "site"));
  return row ? contentSchema.parse(JSON.parse(row.value)) : defaultContent;
}
export const content = {
  get: base.handler(getContent),
  save: staff.input(contentSchema).handler(async ({ input }) => {
    await db
      .insert(contentTable)
      .values({
        key: "site",
        value: JSON.stringify(input),
        updatedAt: Date.now(),
      })
      .onConflictDoUpdate({
        target: contentTable.key,
        set: { value: JSON.stringify(input), updatedAt: Date.now() },
      });
    return { saved: true };
  }),
};
