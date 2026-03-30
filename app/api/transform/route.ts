import { NextRequest, NextResponse } from "next/server";
import { crawlWebsite } from "@/lib/crawler";
import { analyzeWebsite, generatePage, generateStructure } from "@/lib/ai";
import { buildExportBundle } from "@/lib/export";
import { formatOpenAIError } from "@/lib/openai-debug";
import { sampleTransformResult } from "@/lib/sample";
import { saveProject } from "@/lib/storage";
import { slugify, validateTransformUrl } from "@/lib/utils";
import type { TransformResult } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const startedAt = Date.now();

  try {
    console.info("[transform] request started");
    const body = await request.json();
    const url = String(body.url ?? "").trim();
    console.info("[transform] raw url received", { url });

    if (!url) {
      console.warn("[transform] rejected empty url");
      return NextResponse.json({ error: "A valid URL is required." }, { status: 400 });
    }

    const validated = validateTransformUrl(url);
    if (!validated.ok) {
      console.warn("[transform] url validation failed", { url, error: validated.error });
      return NextResponse.json({ error: validated.error }, { status: 400 });
    }

    const normalizedUrl = validated.url;
    console.info("[transform] normalized url", { normalizedUrl });
    const pages = await crawlWebsite(normalizedUrl, { maxPages: 3 });
    console.info("[transform] crawl completed", { pageCount: pages.length });

    if (pages.length === 0) {
      console.warn("[transform] crawl returned no pages", { normalizedUrl });
      return NextResponse.json(
        { error: "Unable to extract content from the provided website." },
        { status: 422 }
      );
    }

    const fallback = sampleTransformResult(normalizedUrl, pages);
    console.info("[transform] fallback prepared", { pageCount: pages.length });

    console.info("[transform] starting analysis");
    const analysis = process.env.OPENAI_API_KEY ? await analyzeWebsite(pages) : fallback.analysis;
    console.info("[transform] analysis completed");

    console.info("[transform] building structure");
    const structure = process.env.OPENAI_API_KEY
      ? await generateStructure(pages, analysis)
      : fallback.structure;
    console.info("[transform] structure completed", {
      navigation: structure.navigation.map((item) => item.slug)
    });

    console.info("[transform] generating page payloads");
    const generatedPages = process.env.OPENAI_API_KEY
      ? Object.fromEntries(
          await Promise.all(
            structure.navigation.slice(0, 2).map(async (item, index) => {
              const sourcePage = pages[index] || pages[0];
              console.info("[transform] generating page", {
                pageLabel: item.label,
                pageSlug: item.slug,
                sourcePageUrl: sourcePage.url
              });
              const page = await generatePage(item.label, sourcePage, pages, analysis, structure);
              console.info("[transform] generated page", {
                pageLabel: item.label,
                pageSlug: item.slug
              });
              return [item.slug, { ...page, slug: item.slug }] as const;
            })
          )
        )
      : fallback.generatedPages;

    const sessionId = crypto.randomUUID();

    const result: TransformResult = {
      sessionId,
      sourceUrl: normalizedUrl,
      crawledAt: new Date().toISOString(),
      pages,
      analysis,
      structure: {
        ...structure,
        navigation: structure.navigation.slice(0, 2).map((item) => ({
          ...item,
          slug: slugify(item.slug || item.label)
        }))
      },
      generatedPages
    };

    result.exportBundle = buildExportBundle(result);
    saveProject(result);
    console.info("[transform] request finished", {
      sessionId,
      durationMs: Date.now() - startedAt
    });

    return NextResponse.json(result);
  } catch (error) {
    const formatted = formatOpenAIError(error);
    console.error("[transform] request failed", {
      durationMs: Date.now() - startedAt,
      ...formatted
    });

    return NextResponse.json(formatted, { status: formatted.status });
  }
}
