import type { MetadataRoute } from "next";
import { reviewPath, sandboxPath } from "@/content/marketing-products";
import { SITE_URL } from "@/lib/metadata";

const paths = ["/", reviewPath, sandboxPath, "/pricing", "/compare", "/security", "/about-us", "/contact-us", "/privacy-policy", "/terms-of-service"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
