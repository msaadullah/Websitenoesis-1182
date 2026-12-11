import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { runableManagedAuth } from "@runablehq/managed-auth/server";
import { db } from "./database";
import { configuredOrigins } from "./configured-origins";

export const allowedOrigins = [
  new URL(process.env.WEBSITE_URL!).origin,
  "http://localhost:4200",
  ...configuredOrigins("STAFF_AUTH_ORIGINS"),
];
export const staffEmails = () =>
  (process.env.STAFF_EMAIL_ALLOWLIST ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
export const auth = betterAuth({
  basePath: "/api/auth",
  baseURL: process.env.WEBSITE_URL,
  database: drizzleAdapter(db, { provider: "sqlite" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 12,
    disableSignUp: true,
  },
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: allowedOrigins,
  plugins: [
    ...runableManagedAuth({
      applicationId: process.env.APPLICATION_ID!,
      issuer: process.env.VITE_RUNABLE_AUTH_ISSUER!,
    }),
  ],
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (!staffEmails().includes(user.email.toLowerCase())) return false;
          return { data: user };
        },
      },
    },
  },
});
