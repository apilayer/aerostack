import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/basePath";

const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://apilayer.com").replace(/\/$/, "")}${BASE_PATH || "/devtools/aerostack"}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "hourly", priority: 1 }];
}
