import app from "./api";
import { resolve, sep } from "node:path";
import ports from "../../../__ports.cjs";

const dist = resolve(import.meta.dirname, "../dist");
const headers = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};
const server = Bun.serve({
  port: Number(process.env.PORT ?? ports.website),
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return app.fetch(request);
    let path: string;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      return new Response("Invalid path", { status: 400, headers });
    }
    const filePath = resolve(dist, "." + path);
    if (filePath !== dist && !filePath.startsWith(dist + sep))
      return new Response("Invalid path", { status: 400, headers });
    // Public page snapshots take priority, including their page-specific metadata.
    const page = Bun.file(resolve(filePath, "index.html"));
    if (await page.exists())
      return new Response(page, {
        headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
      });
    if (/\.[a-z0-9]+$/i.test(path)) {
      const asset = Bun.file(filePath);
      if (await asset.exists()) return new Response(asset, { headers });
      return new Response("Not found", { status: 404, headers });
    }
    const index = Bun.file(resolve(dist, "index.html"));
    const html = (await index.text()).replace(
      '<meta name="robots" content="index,follow"',
      '<meta name="robots" content="noindex,nofollow"',
    );
    return new Response(html, {
      status: path === "/staff" ? 200 : 404,
      headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
    });
  },
});
console.log(`Noesis server listening on ${server.port}`);
