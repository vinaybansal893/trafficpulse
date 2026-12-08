/** Per-page title and share text, used by every route's head(). */
export function pageHead(title: string, description: string) {
  const full = `${title} · TrafficPulse`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
