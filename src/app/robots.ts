import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/lib/site";

/** Allow major search + AI crawlers; block internal/API routes. */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/_next/static/media/"];
  const aiAgents = [
    "GPTBot",
    "ChatGPT-User",
    "Google-Extended",
    "Googlebot",
    "Bingbot",
    "Applebot",
    "Applebot-Extended",
    "anthropic-ai",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Bytespider",
    "CCBot",
    "FacebookBot",
    "meta-externalagent",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...aiAgents.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
