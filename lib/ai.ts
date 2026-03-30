import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import { slugify, summarizeText } from "@/lib/utils";
import type { GeneratedPage, NormalizedPage, SiteStructure, WebsiteAnalysis } from "@/lib/types";

const analysisSchema = z.object({
  summary: z.string(),
  detectedSections: z.array(z.string()),
  layoutIssues: z.array(z.string()),
  spacingProblems: z.array(z.string()),
  typographyProblems: z.array(z.string()),
  uxIssues: z.array(z.string()),
  preservationNotes: z.array(z.string())
});

const pageSchema = z.object({
  slug: z.string(),
  name: z.string(),
  sections: z.array(
    z.discriminatedUnion("type", [
      z.object({
        type: z.literal("hero"),
        title: z.string(),
        subtitle: z.string(),
        cta: z.string(),
        image: z.string()
      }),
      z.object({
        type: z.literal("features"),
        items: z.array(
          z.object({
            title: z.string(),
            description: z.string(),
            image: z.string()
          })
        )
      }),
      z.object({
        type: z.literal("content"),
        title: z.string(),
        text: z.string(),
        image: z.string()
      }),
      z.object({
        type: z.literal("testimonials"),
        items: z.array(z.string())
      }),
      z.object({
        type: z.literal("cta"),
        text: z.string(),
        button: z.string()
      }),
      z.object({
        type: z.literal("footer"),
        content: z.string()
      })
    ])
  ),
  improvements: z.array(z.string())
});

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  return new OpenAI({ apiKey });
}

function getModel() {
  return process.env.OPENAI_MODEL || "gpt-4.1-mini";
}

function ensureParsed<T>(value: T | null, label: string): T {
  if (!value) {
    throw new Error(`OpenAI did not return a parsed ${label} payload.`);
  }

  return value;
}

function buildContentDigest(pages: NormalizedPage[]) {
  return pages
    .map((page, index) =>
      [
        `Page ${index + 1}: ${page.url}`,
        `Title: ${page.title}`,
        `Headings:\n${summarizeText(page.headings, 8)}`,
        `Paragraphs:\n${summarizeText(page.paragraphs, 6)}`,
        `Images:\n${summarizeText(page.images, 6)}`,
        `HTML:\n${page.html.slice(0, 8000)}`
      ].join("\n")
    )
    .join("\n\n");
}

function buildCurrentPageDigest(page: NormalizedPage) {
  return [
    `Page URL: ${page.url}`,
    `Page Title: ${page.title}`,
    `Headings:\n${summarizeText(page.headings, 12)}`,
    `Paragraphs:\n${summarizeText(page.paragraphs, 10)}`,
    `Images:\n${summarizeText(page.images, 10)}`,
    `HTML:\n${page.html.slice(0, 12000)}`
  ].join("\n\n");
}

function distributeImages(page: GeneratedPage, fallbackImages: string[], sourcePageUrl: string): GeneratedPage {
  const imagePool = fallbackImages.filter(Boolean);
  let cursor = 0;

  const nextImage = () => {
    const image = imagePool[cursor] || imagePool[0] || "";
    cursor += 1;
    return image;
  };

  const sections = page.sections.map((section) => {
    if (section.type === "hero") {
      return { ...section, image: section.image || nextImage() };
    }

    if (section.type === "features") {
      return {
        ...section,
        items: section.items.map((item) => ({
          ...item,
          image: item.image || nextImage()
        }))
      };
    }

    if (section.type === "content") {
      return { ...section, image: section.image || nextImage() };
    }

    return section;
  });

  return {
    ...page,
    sections,
    sourcePageUrl
  };
}

export async function analyzeWebsite(pages: NormalizedPage[]): Promise<WebsiteAnalysis> {
  const client = getClient();
  const digest = buildContentDigest(pages);
  console.info("[ai] analyzeWebsite started", {
    model: getModel(),
    pageCount: pages.length,
    digestLength: digest.length
  });

  const response = await client.responses.parse({
    model: getModel(),
    input: [
      {
        role: "system",
        content:
          "You are a senior frontend refactoring specialist. Analyze the existing website precisely. Identify existing sections and layout, spacing, typography, and UX issues without inventing new content or changing the site's meaning."
      },
      {
        role: "user",
        content: [
          "Analyze this website as a precision refactor.",
          "Preserve original content, structure, and images.",
          "Return only findings about the existing site and what should be improved visually.",
          digest
        ].join("\n\n")
      }
    ],
    text: {
      format: zodTextFormat(analysisSchema, "website_analysis")
    }
  });

  console.info("[ai] analyzeWebsite completed");
  return ensureParsed(response.output_parsed, "analysis");
}

export async function generateStructure(
  pages: NormalizedPage[],
  _analysis: WebsiteAnalysis
): Promise<SiteStructure> {
  console.info("[ai] generateStructure completed locally", {
    pageCount: pages.length
  });
  return {
    pages: pages.map((page, index) => page.title || `Page ${index + 1}`),
    navigation: pages.map((page, index) => ({
      label: page.title || `Page ${index + 1}`,
      slug: slugify(page.title || `page-${index + 1}`)
    }))
  };
}

export async function generatePage(
  pageName: string,
  currentPage: NormalizedPage,
  _pages: NormalizedPage[],
  analysis: WebsiteAnalysis,
  structure: SiteStructure
): Promise<GeneratedPage> {
  const client = getClient();
  const digest = buildCurrentPageDigest(currentPage);
  console.info("[ai] generatePage started", {
    model: getModel(),
    pageName,
    sourcePageUrl: currentPage.url,
    digestLength: digest.length
  });

  const response = await client.responses.parse({
    model: getModel(),
    input: [
      {
        role: "system",
        content:
          "You are a precision website refactorer. Preserve the original content, images, and logical structure. Do not invent new copy, fake sections, or generic templates. Improve only design hierarchy, spacing, readability, CTA placement, and image distribution. Return only JSON that matches the schema."
      },
      {
        role: "user",
        content: [
          `Refactor the page "${pageName}" into a modern version of the same page.`,
          "Use the existing headings, paragraphs, and images.",
          "Every major section must feel complete and use provided imagery where applicable.",
          "Do not change meaning. Do not add random sections.",
          `Detected sections: ${analysis.detectedSections.join("; ")}`,
          `Layout issues: ${analysis.layoutIssues.join("; ")}`,
          `Spacing problems: ${analysis.spacingProblems.join("; ")}`,
          `Typography problems: ${analysis.typographyProblems.join("; ")}`,
          `UX issues: ${analysis.uxIssues.join("; ")}`,
          `Preserved navigation labels: ${structure.navigation.map((item) => item.label).join(", ")}`,
          digest
        ].join("\n\n")
      }
    ],
    text: {
      format: zodTextFormat(pageSchema, `${slugify(pageName)}_page`)
    }
  });

  const parsed = ensureParsed(response.output_parsed, "page");
  console.info("[ai] generatePage completed", {
    pageName,
    sectionCount: parsed.sections.length
  });

  return distributeImages(
    {
      ...parsed,
      slug: slugify(parsed.slug || pageName),
      sourcePageUrl: currentPage.url
    },
    currentPage.images,
    currentPage.url
  );
}
