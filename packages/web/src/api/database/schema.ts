import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";
export * from "./auth-schema";

export const inquiries = sqliteTable("inquiries", {
  id: text("id").primaryKey(), name: text("name").notNull(), email: text("email").notNull(),
  phone: text("phone"), company: text("company").notNull(), jobTitle: text("job_title"),
  service: text("service").notNull(), challenge: text("challenge").notNull(),
  consent: integer("consent", { mode: "boolean" }).notNull(), consentText: text("consent_text").notNull(),
  createdAt: integer("created_at").notNull(), source: text("source").notNull(),
  status: text("status").notNull().default("new"),
}, t => [index("inquiries_created_idx").on(t.createdAt)]);
export const content = sqliteTable("content", {
  key: text("key").primaryKey(), value: text("value").notNull(), updatedAt: integer("updated_at").notNull(),
});
export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(), count: integer("count").notNull(), expiresAt: integer("expires_at").notNull(),
});
export const formTickets = sqliteTable("form_tickets", {
  token: text("token").primaryKey(), createdAt: integer("created_at").notNull(),
});
