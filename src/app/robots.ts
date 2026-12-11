import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

/**
 * AI training and scraping crawlers walk every one of the ~6,000 record pages in both languages and gave this
 * site most of its Vercel traffic. Search engines and link previews are still allowed.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
  "FacebookBot",
  "PerplexityBot",
  "cohere-ai",
  "Diffbot",
  "omgili",
  "ImagesiftBot",
  "Timpibot",
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "PetalBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Embeds are noindex, and the JSON routes only feed the site's own search and compare tools.
      { userAgent: "*", allow: "/", disallow: ["/api/", "/data/", "/search-index/", "/embed/", "/fr/embed/"], crawlDelay: 5 },
      { userAgent: AI_CRAWLERS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
