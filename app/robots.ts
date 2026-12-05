import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/login/"] }, // keep private pages out of Google
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
