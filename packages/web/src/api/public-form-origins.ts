import { allowedOrigins } from "./auth";
import { configuredOrigins } from "./configured-origins";

// Explicit public-form-only proxy origins. Never infer trust from Host or
// forwarded headers, and never expand the staff/authentication allowlist.
export function publicFormOrigins() {
  const extra = configuredOrigins("PUBLIC_FORM_ORIGINS");
  return [...new Set([...allowedOrigins, ...extra])];
}