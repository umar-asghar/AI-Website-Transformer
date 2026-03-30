import * as cheerio from "cheerio";
import type { NormalizedPage } from "@/lib/types";

export function extractInternalLinks(html: string, baseUrl: string) {
  const $ = cheerio.load(html);
  const base = new URL(baseUrl);
  const links = new Set<string>();

  $("a[href]").each((_, element) => {
    const href = $(element).attr("href");

    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return;
    }

    try {
      const url = new URL(href, baseUrl);
      if (url.hostname === base.hostname) {
        url.hash = "";
        links.add(url.toString());
      }
    } catch {
      return;
    }
  });

  return Array.from(links);
}

export function normalizePageContent(html: string, pageUrl: string): NormalizedPage {
  const $ = cheerio.load(html);

  const title = $("title").first().text().trim() || $("h1").first().text().trim() || pageUrl;
  const headings = $("h1, h2, h3")
    .map((_, element) => $(element).text().replace(/\s+/g, " ").trim())
    .get()
    .filter(Boolean)
    .slice(0, 12);

  const paragraphs = $("p")
    .map((_, element) => $(element).text().replace(/\s+/g, " ").trim())
    .get()
    .filter((text) => text.length > 40)
    .slice(0, 12);

  const images = $("img[src]")
    .map((_, element) => $(element).attr("src"))
    .get()
    .filter(Boolean)
    .slice(0, 8)
    .map((src) => {
      try {
        return new URL(src!, pageUrl).toString();
      } catch {
        return src!;
      }
    });

  return {
    url: pageUrl,
    title,
    headings,
    paragraphs,
    images,
    html
  };
}
