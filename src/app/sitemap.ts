import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bugragormus.dev";
  const staticRoutes = ["", "/projects", "/about", "/contact"].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((proj) => ({
    url: `${baseUrl}/projects/${proj.slug}`,
    changeFrequency: "monthly" as const,
    priority: proj.featured ? 0.9 : 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
