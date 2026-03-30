import { extractInternalLinks, normalizePageContent } from "@/lib/parser";
import type { NormalizedPage } from "@/lib/types";

type CrawlOptions = {
  maxPages?: number;
  timeoutMs?: number;
};

async function fetchHtml(url: string, timeoutMs = 8000) {
  console.info("[crawler] fetching html", { url, timeoutMs });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const response = await fetch(url, {
    headers: {
      "User-Agent": "AI Full Website Transformer/1.0"
    },
    signal: controller.signal,
    redirect: "follow"
  });
  clearTimeout(timeout);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url} (${response.status})`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    throw new Error(`Unsupported content type for ${url}`);
  }

  console.info("[crawler] fetch succeeded", { url, status: response.status, contentType });
  return response.text();
}

export async function crawlWebsite(url: string, options: CrawlOptions = {}) {
  const maxPages = options.maxPages ?? 3;
  const timeoutMs = options.timeoutMs ?? 8000;
  const queue = [url];
  const visited = new Set<string>();
  const pages: NormalizedPage[] = [];
  console.info("[crawler] crawl started", { url, maxPages, timeoutMs });

  while (queue.length > 0 && pages.length < maxPages) {
    const current = queue.shift()!;
    if (visited.has(current)) {
      console.info("[crawler] skipping visited page", { current });
      continue;
    }

    visited.add(current);
    console.info("[crawler] visiting page", {
      current,
      visitedCount: visited.size,
      queueLength: queue.length
    });

    try {
      const html = await fetchHtml(current, timeoutMs);
      pages.push(normalizePageContent(html, current));
      console.info("[crawler] page normalized", {
        current,
        pagesCollected: pages.length
      });

      const links = extractInternalLinks(html, current);
      console.info("[crawler] internal links extracted", { current, linkCount: links.length });
      for (const link of links) {
        if (!visited.has(link) && !queue.includes(link) && queue.length + pages.length < maxPages + 4) {
          queue.push(link);
          console.info("[crawler] queued internal link", { from: current, link });
        }
      }
    } catch (error) {
      console.error("[crawler] page failed", {
        current,
        error: error instanceof Error ? error.message : "Unknown crawler error"
      });
      continue;
    }
  }

  console.info("[crawler] crawl finished", {
    url,
    pagesCollected: pages.length,
    visitedCount: visited.size
  });
  return pages;
}
