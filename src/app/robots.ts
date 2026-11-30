import type { MetadataRoute } from "next";
import { IS_PREVIEW_DEPLOYMENT } from "@/constants/seo";
import { canonicalUrl } from "@/services/seo";

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW_DEPLOYMENT) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: canonicalUrl("/sitemap.xml"),
  };
}
