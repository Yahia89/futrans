import type { MetadataRoute } from "next";
import { counties } from "@/lib/locations";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/referral",
    "/career",
    "/privacy-policy",
    "/sms-terms",
    "/company-policy",
    ...counties.map(({ slug }) => `/locations/${slug}`),
  ];

  return paths.map((path) => ({ url: siteUrl + path }));
}
