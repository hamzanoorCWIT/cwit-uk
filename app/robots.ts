import type { MetadataRoute } from "next";
import { STAGING_ROUTE_PREFIXES } from "@/app/lib/staging-routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [...STAGING_ROUTE_PREFIXES],
    },
  };
}
