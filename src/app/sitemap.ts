import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "monthly", priority: 1 },
    { url: u("/projects"), changeFrequency: "monthly", priority: 0.9 },
    ...projects.map((p) => ({ url: u(`/projects/${p.slug}`), changeFrequency: "yearly" as const, priority: p.group === "completed" ? 0.8 : 0.6 })),
    { url: u("/office"), changeFrequency: "yearly", priority: 0.6 },
    { url: u("/approach"), changeFrequency: "yearly", priority: 0.5 },
    { url: u("/contact"), changeFrequency: "yearly", priority: 0.7 },
    { url: u("/bathlab"), changeFrequency: "monthly", priority: 0.8 },
  ];
}
