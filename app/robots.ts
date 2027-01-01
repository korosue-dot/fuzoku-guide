import type { MetadataRoute } from "next";

// Prototype with sample data only: disallow crawling until real, verified
// listings are published. Remove this file (and the layout robots metadata)
// when launching for real.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
