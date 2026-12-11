# Noesis Consultancy — completion state

## Delivered implementation
- Custom black/forest/emerald + paper editorial visual identity, self-hosted Poppins/Cormorant.
- Home, About, Services + 4 details, Industries, Insights + 3 details, Contact, Privacy, Staff, 404.
- Deferred Three.js sculpture, static fallback, pause/reduced-motion controls; reused revised brand film with captions/transcript.
- SQL inquiry storage, exact consent/source/timestamp, server validation, HMAC email/global rate limits, honeypot and one-use timed tickets.
- Managed Google and provisioned email auth; server-side verified allowlist authorization, no public staff registration.
- Review/status/export/formula escaping/deletion/manual retention; validated services/articles/privacy editor.
- Build-time public SEO snapshots and sitemap; production server tested; dev preview restored to assigned port 4200.
- SETUP.md and external setup guide include schema/env/deployment/launch blockers.

## Verification
- Final root build and lint successful. Five-page automated WCAG A/AA sample returned no violations after contrast fix.
- Browser contact saved and independently read in SQL. Test fixtures/accounts cleaned.
- Backend denial and authorized CRUD/export/retention/content/password-auth tests passed.
- Desktop/mobile no overflow; search empty state and mobile navigation passed.
- Reduced motion and disabled-WebGL fallback passed.
- Production route-specific titles, 14-route sitemap, static/404/API behavior passed.
- Build has nonfatal template Vite and chunk-size warnings.

## Launch configuration still required
- STAFF_EMAIL_ALLOWLIST intentionally empty; real external Google owner login not yet tested.
- Replace founder/team/public contact and privacy controller placeholders.
- Review retention/legal/analytics requirements and backup policy.
- Final domain/WEBSITE_URL, rebuild and platform publication are not completed.
- No email alerts/confirmations, calendar appointments or scheduled purge configured.

## Brain imagery refinement
- Reused existing brain-plate.png and exploded-brain.png; background removed and five layer assets prepared as WebP.
- Added connected/exploded image explorer with selection, separation slider, reset, explanations and responsible-use notes.
- Integrated on Home and AI service detail; contextual imagery added to AI article/cards.
- Desktop/mobile interactions, image loading, no-overflow, zero sampled WCAG violations and no browser errors verified.

## About video refinement
- Attached film and two brain images SHA-256 match existing integrated originals; no duplicate media replacement needed.
- New supplied five-panel artwork is used as the introduction-film poster.
- Shared player now appears in the homepage About section and near the top of About page, rather than after team placeholders.
- Real playback, 30-second duration, caption track, no autoplay, mobile no-overflow and zero sampled film accessibility violations verified. Final build/lint passed.

## Contact form proxy fix
- Reproduced the user-facing secure-form failure: preview proxy rewrites Origin to its exact E2B sandbox hostname, which the public form previously rejected with 403.
- Added optional exact `PUBLIC_FORM_ORIGINS` configuration for ticket/submission middleware only. Configured the observed sandbox origin in root .env; staff/auth trusted origins remain unchanged. No wildcard or forwarded-header trust.
- Restarted the assigned-port dev server. Public preview browser token issuance and actual submission returned 200; independently verified consent/source/reference in SQL and removed only the unique QA inquiry.
- Mobile secure form enabled, no horizontal overflow, no page errors. Unlisted/attacker origins and staff access via the public proxy exception remain denied with 403.
- Root build and lint passed. Regression script: /home/user/noesis-qa/test-contact-proxy.py. Recheck proxy configuration if sandbox hostname changes or after publication.
