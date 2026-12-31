import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dharmapuristartupclub.org";
  const routes = [
    "",
    "/about",
    "/programs",
    "/incubation",
    "/mentorship",
    "/women-entrepreneurs",
    "/inclusive-innovation",
    "/events",
    "/community",
    "/resources",
    "/news",
    "/join",
    "/apply",
    "/contact",
    "/faqs",
    "/privacy",
    "/terms",
    "/accessibility",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
