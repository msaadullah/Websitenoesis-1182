import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { auth, staffEmails, allowedOrigins } from "../auth";

export const staff = base.use(async ({ context, next }) => {
  const origin = context.headers.get("origin");
  if (origin && !allowedOrigins.includes(origin))
    throw new ORPCError("FORBIDDEN");
  const session = await auth.api.getSession({ headers: context.headers });
  if (!session)
    throw new ORPCError("UNAUTHORIZED", { message: "Sign in to continue." });
  if (
    !session.user.emailVerified ||
    !staffEmails().includes(session.user.email.toLowerCase())
  )
    throw new ORPCError("FORBIDDEN", {
      message:
        "Staff access requires a verified email on the configured allowlist.",
    });
  return next({ context: { user: session.user } });
});
