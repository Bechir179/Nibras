import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "about/", "what-we-do/", "solutions/", "approach/", "contact/"].map((p) => ({
    url: `${siteConfig.url}/${p}`,
    changeFrequency: "monthly",
  }));
}
