# Noesis Consultancy — setup and launch guide

## Ready for review, not yet cleared for public launch

The website, SQL-backed inquiry flow and protected staff workspace are implemented. **Staff access is intentionally locked:** the configured email allowlist is empty. Replace the visible founder/contact/privacy placeholders and review privacy/analytics disclosures before publishing.

No email alerts, email confirmations, calendar booking, marketing enrollment or vector database are configured. “Book a Consultation” opens the inquiry form; it does not reserve a time.

## Stack and project map

- Bun workspace; React 19, Vite, Wouter and TanStack Query frontend.
- Hono hosts typed oRPC procedures and Better Auth routes.
- Drizzle with libSQL/Turso (conventional SQLite SQL storage).
- Lazy-loaded Three.js decorative hero with a static CSS fallback, reduced-motion handling and pause control.
- `design.md`: palette, typography and layout decisions.
- `packages/web/src/shared/content.ts`: original service/article/privacy content.
- `packages/web/src/api/routes/`: content and inquiry operations.
- `packages/web/src/api/database/`: application and generated authentication schema.
- `packages/web/src/web/pages/`: public and staff screens.
- `packages/web/src/web/components/ai-explorer.tsx`: image-led five-layer AI explainer on Home and the AI service page.
- `packages/web/src/web/queries/site.ts`: typed query/mutation options.
- `packages/web/public/`: self-hosted fonts, supplied banner, revised Noesis Consultancy film, captions, favicon and crawl files.
- `packages/web/scripts/prerender.ts`: build-time crawlable public-page snapshots and sitemap.
- `packages/web/src/http-server.ts`: production static-page routing and API handoff.

Do not edit template-managed `__` files. All configuration and secrets live in the single root `.env`. Never expose database or authentication secrets through `VITE_` variables.

## Local development

From the app root:

```sh
bun install
bun run dev
```

The app’s assigned web port is **4200**, read from managed port configuration. Do not override it. Web and API run on the same origin. The current preview is `https://noesisc-zrt4qfw-preview-4200.runable.site/`.

```sh
bun run build
bun run lint
```

The production build creates crawlable snapshots for 14 initial public routes. The production entry point serves page-specific HTML, static assets, proper 404 responses and the API. Development serves the React application through Vite.

## Environment variables

| Key | Purpose |
|---|---|
| `DATABASE_URL` | Server-only Turso/libSQL SQL database URL. Already provisioned in this project. |
| `DATABASE_AUTH_TOKEN` | Server-only database credential. Never publish or log. |
| `BETTER_AUTH_SECRET` | Server-only session signing secret; also salts one-way email rate-limit identifiers. |
| `WEBSITE_URL` | Full canonical application origin. Used by auth, trusted-origin checks and SEO snapshots. Update to the final HTTPS origin before rebuilding/publishing. |
| `PUBLIC_FORM_ORIGINS` | Optional comma-separated exact HTTP(S) proxy origins for public contact ticket/submission requests only. Some preview proxies rewrite Origin to the sandbox origin. Configure the specific observed proxy origin; no wildcards. Does not expand staff/authentication access. |
| `STAFF_EMAIL_ALLOWLIST` | Comma-separated verified staff emails; empty means no staff authorization. Not prefixed `VITE_`. |
| `INQUIRY_RETENTION_DAYS` | Manual purge threshold, default 365; permitted range 1–3650. Invalid values fall back to 365. Review before launch. |
| `APPLICATION_ID` | Platform-injected app identity for managed authentication. |
| `VITE_APPLICATION_ID` | Nonsecret browser identity for managed authentication. |
| `VITE_RUNABLE_AUTH_ISSUER` | Platform-managed authentication issuer. |
| `NODE_ENV` | Development/production runtime mode. |

The scaffold also includes platform storage, AI gateway and payment values. This website does not use them for contacts or insights. Leave platform-owned values intact. Use secure secret settings or a masked terminal—not chat messages or committed files—for credentials.

The application permits its configured `WEBSITE_URL` origin and `http://localhost:4200` for authentication and protected writes. Additional environments require explicit trusted-origin configuration in `src/api/auth.ts`; do not switch to reflective wildcard auth origins.

For preview contact-form requests, the proxy can rewrite Origin to its exact sandbox host rather than the public preview hostname. `PUBLIC_FORM_ORIGINS` handles that public-form-only exception. Update this setting if the sandbox host changes, remove obsolete entries, and restart/redeploy after environment changes. Never trust a client-supplied Host or forwarded header automatically. Verify the contact form again after publishing, since the production proxy may differ.

## Database schema

| Table | Important columns | Purpose |
|---|---|---|
| `inquiries` | UUID `id`; `name`, `email`, `phone`, `company`, `job_title`, `service`, `challenge`; boolean `consent`; exact `consent_text`; millisecond `created_at`; `source`; `status` | Primary contact records. Date index supports review and retention. Optional fields may be empty/null. Source is contact/privacy; status is new/reviewed/closed. |
| `content` | Primary-key `key`; JSON text `value`; millisecond `updated_at` | Validated editorial content. The `site` row holds services, articles and privacy/consent copy. |
| `form_tickets` | UUID `token`; millisecond `created_at` | One-use server-issued form tickets, valid between 2.5 seconds and one hour. |
| `rate_limits` | Primary-key `key`; atomic `count`; millisecond `expires_at` | Shared SQL rate limits across instances/restarts. Email keys are HMAC hashes, not plaintext addresses. |
| `user` | Identity, unique email, `email_verified`, timestamps | Better Auth identities. |
| `account` | Provider/credential information, user foreign key | Better Auth credentials; passwords are hashed. |
| `session` | Session token, expiry, user foreign key | Better Auth sessions. |
| `verification` | Identifier, value, expiry | Better Auth verification records. |

There is **no vector database**: keyword search across the small Insights library is sufficient. Contact records never use vector storage.

The provisioned database already has the schema applied with `db:push`. A reproducible initial migration is in `packages/web/drizzle/0000_glamorous_quasimodo.sql`.

For a **new, empty** database:

```sh
# Run from packages/web; commands load the root .env
bun run db:migrate
```

For future schema development:

```sh
bun run db:generate
# Inspect generated SQL before applying to a migration-managed database
bun run db:migrate
```

Do not apply the initial migration again to this already-pushed database without first baselining its migration journal. For local iterative schema changes, `bun run db:push` is available. Back up data and establish a migration policy before production changes; do not mix push and migration histories casually.

## Enable staff access

1. Add the intended staff’s verified emails to root `.env`, for example a comma-separated list under `STAFF_EMAIL_ALLOWLIST`. Do not include untrusted addresses.
2. Restart the server after changing environment values. A signed-in account alone never grants authorization.
3. Open `/staff` and use **Continue with Google**. The managed broker supplies the Google flow; no custom Google client secret is required.
4. Authorization requires both a verified email and an exact allowlist match. Every review/export/update/delete/content operation checks this server-side.

For email/password accounts, there is **no public registration** and no email delivery/password-recovery service. A trusted administrator can provision a verified account using the masked terminal helper, after independently verifying ownership of the email:

```sh
# Run from packages/web; substitute the intended address and name.
bun --env-file=../../.env scripts/provision-staff.ts staff@example.com "Staff name"
```

The helper requires an interactive terminal, a 12+ character password and an allowlisted email. It refuses existing accounts. Do not mark an unknown person’s account verified merely because they know an allowlisted email. Use Google if password recovery is required; add a verified transactional-email integration before offering self-service reset.

## Inquiry handling

**Public form fields:** name, work email, organization, optional phone/job title, service interest, challenge description and explicit consent. Field lengths/types and consent are checked on the server. The current exact consent wording is compared with the submission and stored alongside the record.

**Spam protections:** hidden honeypot, one-use ticket, minimum submission time, one-hour expiry, SQL-backed global limits (200 ticket requests and 100 submissions per 15 minutes), and three submissions per email per 15 minutes. Invalid/spam/session errors are displayed and the form can retry. These controls reduce abuse; they are not a guarantee against bots. For higher-volume public traffic, add edge per-client throttling and/or a verified CAPTCHA provider. Global limits can affect legitimate traffic under an attack.

**Staff tools:** newest 1,000 inquiries displayed; protected CSV export includes all records; review/close status; confirmed permanent deletion; confirmed manual purge beyond the retention threshold. CSV cells are escaped and formula-leading text is neutralized. Exports contain personal information—restrict their storage and sharing.

**Retention is not automatic.** Staff must run the purge; no schedule was created. Deleted live records may still exist in provider backups until those backups expire. Define backup retention, access control and restoration procedures before launch.

## Edit services, Insights and privacy

At `/staff`, open **Content editor**. Choose services, articles or privacy; edit the fields; **Save & publish** applies a validated SQL version to the public React pages. Use blank lines for paragraphs. Plain text is rendered safely; HTML is not supported. Entries can be added or removed in a draft; slugs must be unique lowercase hyphen-separated words.

Changing an entry’s slug changes its URL. Keep stable slugs or implement redirects before renaming a public article/service. Article dates, categories, reading times and excerpts are editable. Verify claims and dates before publishing. The initial editorial perspectives are not client case studies.

**Rebuild after editorial changes to refresh build-time crawler snapshots and sitemap.** The interactive pages read live SQL content, but HTML snapshots reflect the last build. At the final domain, update `WEBSITE_URL`, rebuild and republish so canonical/social URLs and sitemap match it.

## Deployment

1. Complete the launch checklist below.
2. Confirm production database credentials, application identity, signing secret, final `WEBSITE_URL` and staff allowlist in secure environment settings.
3. Run `bun install`, then `bun run build` and `bun run lint`.
4. Use the Runable website preview’s **publish option**. Domain and publishing settings are controlled through the platform UI, not this guide.
5. Verify final HTTPS URLs, page-specific HTML titles, sitemap, contact persistence and the intended staff’s actual sign-in.

For local production verification, the root `bun run start` uses the included PM2 configuration and composition entrypoint `src/server.ts`; `bun run stop` stops it. Stop the development server first to avoid a port collision. Do not run development and production on port 4200 simultaneously.

## Launch checklist

- [ ] Configure and test the intended verified staff account. The real external Google sign-in flow has not been tested with an owner account because none was supplied.
- [ ] Replace founder/team profile placeholders with verified details and permitted photographs.
- [ ] Supply public email, phone and location, or explicitly decide not to display them.
- [ ] Replace the privacy controller/entity/jurisdiction/contact placeholder and review legal basis, processor arrangements, rights handling and retention.
- [ ] Review platform analytics disclosures and jurisdiction-specific consent requirements; no separate cookie-consent platform has been integrated.
- [ ] Review all service descriptions and editorial perspectives. No invented clients, testimonials, logos, metrics or credentials have been added.
- [ ] Choose final domain, update `WEBSITE_URL`, rebuild and verify SEO URLs.
- [ ] Establish database backups, staff-account lifecycle, retention cadence and private CSV handling.
- [ ] Decide whether to add staff email alerts or a booking calendar; neither is configured.

## Verification performed

- Root production build and lint completed successfully.
- Desktop and 390px mobile pages checked: no horizontal overflow, working mobile navigation and Insights no-results state.
- Contact form submitted through the browser; persistence independently confirmed in SQL; synthetic QA records removed.
- Backend tests covered denied unauthenticated/unallowlisted/unverified access; authorized password sign-in, content save, inquiry review/export/deletion, CSV formula protection, one-use ticket rejection and retention purge. Temporary accounts removed; deployed allowlist unchanged.
- Production HTTP checks covered 14-route sitemap, page-specific titles, static files, 404s and API health.
- Reduced-motion rendering uses no WebGL canvas. Three.js is deferred, capped at device pixel ratio 1.5, pauses offscreen/background and cleans up resources. Native video is user-controlled, does not autoplay and includes English captions plus a transcript.
- Automated WCAG A/AA checks sampled Home, About, Contact, Insights and Staff. After correcting the service-number contrast, the repeated checks reported zero violations on those five pages. Non-WebGL fallback also passed. This is a sample automated audit, not accessibility certification.

Re-run the backend test helper on a **test database**, not production, because it creates temporary fixtures and invokes retention handling:

```sh
bun --env-file=../../.env scripts/test-backend.ts
```

Build warnings remain for template-managed Vite compatibility/deprecation notices and bundle size. They are warnings, not build failures; the 3D bundle is lazy-loaded. No production publication or custom-domain setup is claimed by this delivery.
## Interactive brain artwork

The saved Noesis brain pictures are now integrated into the AI content: a five-layer explorer on Home and the AI service detail page, an exploded-brain thumbnail for AI Insights, and connected-brain imagery in AI articles. The explorer uses transparent image slices rather than adding another WebGL scene. Visitors can select LLMs, memory, agents, tools and data intelligence; switch connected/exploded views; adjust layer separation; and reset the view. Each layer has an explanation, example and responsible-use guardrail. The brain is explicitly presented as an illustration, not anatomy or a literal AI architecture. Keyboard/native range controls, mobile layout and reduced-motion behavior are supported.

## About video placement
The exact attached 30-second Noesis Consultancy film is embedded in the homepage About introduction and prominently below the About page introduction. A reusable player uses the supplied five-panel artwork as its poster, a labelled play button, native playback controls, English captions, transcript and download fallback. No autoplay is enabled. Playback was verified in Chrome on both pages; mobile layout and the sampled accessibility check passed.
