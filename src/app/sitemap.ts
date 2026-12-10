import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const BASE_URL = "https://portofolio-galih-banu.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/projects",
    "/about",
    "/tools",
    "/guestbook",
    "/resume",
    "/links",
    "/legal/privacy",
    "/legal/terms",
  ];

  const projectRoutes = projects.map((p) => `/projects/${p.slug}`);
  const routes = [...staticRoutes, ...projectRoutes];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route.startsWith("/projects") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/projects" ? 0.9 : route.startsWith("/projects/") ? 0.8 : 0.7,
  }));
}
