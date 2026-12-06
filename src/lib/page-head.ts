import { profile } from "./portfolio";

export function pageHead(title: string, description: string, home = false) {
  const pageTitle = home ? profile.siteName : `${title} | ${profile.siteName}`;
  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
