# Noesis Consultancy

A responsive editorial consultancy website with accessible geometric 3D, SQL-backed inquiries and an allowlisted staff workspace.

## Run

```sh
bun install
bun run dev
```

Web and API share the assigned port 4200. Use the single root `.env`. Do not change managed port files or `__` files.

```sh
bun run build
bun run lint
```

See [SETUP.md](SETUP.md) for environment variables, SQL schema, migration guidance, staff provisioning, content editing, security controls, deployment and launch blockers. See [design.md](design.md) for the visual system.

**Before public launch:** configure verified staff emails; replace founder/contact/privacy placeholders; review analytics/privacy requirements; set the final canonical origin and rebuild. No email notifications or calendar booking are configured.
