export function configuredOrigins(key: string): string[] {
  return (process.env[key] ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) => {
      const url = new URL(value);
      if (
        !["http:", "https:"].includes(url.protocol) ||
        url.username || url.password || url.pathname !== "/" ||
        url.search || url.hash || url.hostname.includes("*")
      ) throw new Error(`${key} must contain exact HTTP(S) origins.`);
      return url.origin;
    });
}