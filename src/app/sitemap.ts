import { MetadataRoute } from "next";
import { treatmentsData } from "@/data/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.total32dental.com";

  // Base pages
  const baseRoutes = [
    "",
    "/about",
    "/treatments",
    "/gallery",
    "/testimonials",
    "/contact",
    "/faq",
    "/blog",
    "/privacy",
    "/terms"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  // Dynamic treatment pages
  const treatmentRoutes = treatmentsData.map((t) => ({
    url: `${baseUrl}/treatments/${t.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  return [...baseRoutes, ...treatmentRoutes];
}
