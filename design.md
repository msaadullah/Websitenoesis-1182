# Noesis Consultancy — design system

An editorial strategy consultancy website: grounded, precise, human. Inspired by the supplied emerald-on-black geometric banner, not a generic SaaS template.

## Identity
- Ink #101b18, forest #083d32, emerald #007b59, mint #b9f1cf, warm paper #f7f8f2. Secondary text #5a6861. Accessible dark text on light surfaces; white text on forest.
- Poppins self-hosted body/display, with Cormorant Garamond italic for expressive highlights. Headlines use tight tracking, responsive sizes, never thin low-contrast text.
- Slim outlined logo symbol, small uppercase section labels, hairlines, generous 80–112px section spacing. Mostly squared corners; pills reserved for labels and controls.
- Home uses a light asymmetric hero with an emerald geometric sculpture, followed by a slim expertise strip, editorial intro, numbered service rows, a dark approach section, insights, and a generous contact callout.
- Three.js only lazy-loaded in hero. Static CSS geometry remains behind it; reduced-motion users get the static alternative. Pointer influence is subtle, no scroll hijacking.

## Pages
Home /; About /about; Services /services and /services/:slug; Industries /industries; Insights /insights and /insights/:slug; Contact /contact; Privacy /privacy; Staff /staff.

## Flows and architecture
Typed oRPC and TanStack Query for CMS and inquiries. Contact submission records explicit consent, consent wording, source and timestamp in SQL. Staff Google/email sign-in; server allowlist denies by default. Staff can edit service/article/privacy content, review/export/delete inquiries and purge beyond configured retention. Never invent clients, metrics or testimonials. Founder/contact/privacy details remain clearly marked launch placeholders.

## AI image integration
Use the saved Noesis brain artwork as a dark emerald interactive explainer on Home and the AI service detail page. Five individually cropped transparent layers map metaphorically to LLMs, memory, agents, tools and data intelligence. Native buttons select descriptions/examples/guardrails; connected/exploded controls and a separation slider move the layers. This is an illustrative model, not neurological anatomy or a literal architecture. The connected artwork also supports AI editorial pages. Motion respects reduced-motion preferences; no new WebGL dependency or continuous animation is introduced.

## About film placement
The user-supplied 30-second film is prominently embedded in the homepage About introduction and immediately below the About page introduction. Use the supplied five-panel artwork as its poster, a clearly labelled play control, native playback/caption controls, a transcript, and a download fallback. No autoplay or duplicate media file.
