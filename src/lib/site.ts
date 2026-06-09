const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "");

export const site = {
  name: "Samuel Schill",
  role: "Full-Stack Web & AI Developer",
  title: "Samuel Schill — Full-Stack Web & AI Developer",
  description:
    "Samuel Schill — full-stack web and AI developer building intelligent products with React, TypeScript, and modern LLM tooling.",
  shortDescription: "Full-stack web and AI developer shipping practical, intelligent web products.",
  ogDescription:
    "Full-stack web and AI developer. React, TypeScript, APIs, and practical AI integrations.",
  email: "samuelsch002@gmail.com",
  github: "https://github.com/sstech02",
  linkedin: "https://www.linkedin.com/in/samuel-schill-017b3826a/",
  themeColor: "#141820",
  url: siteUrl || "",
} as const;

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return site.url ? `${site.url}${normalized}` : normalized;
}

export function siteHeadLinks(stylesheet: string) {
  return [
    { rel: "stylesheet", href: stylesheet },
    { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    { rel: "manifest", href: "/site.webmanifest" },
    ...(site.url ? [{ rel: "canonical", href: absoluteUrl("/") }] : []),
  ];
}

export function siteHeadMeta(overrides?: { title?: string; description?: string; path?: string }) {
  const title = overrides?.title ?? site.title;
  const description = overrides?.description ?? site.description;
  const canonical = absoluteUrl(overrides?.path ?? "/");

  return [
    { charSet: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { title },
    { name: "description", content: description },
    { name: "author", content: site.name },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    ...(site.url
      ? [
          { property: "og:url", content: canonical },
          { property: "og:image", content: absoluteUrl("/og-image.svg") },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(site.url ? [{ name: "twitter:image", content: absoluteUrl("/og-image.svg") }] : []),
    { name: "theme-color", content: site.themeColor },
  ];
}
