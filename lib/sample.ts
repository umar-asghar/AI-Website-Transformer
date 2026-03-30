import { slugify } from "@/lib/utils";
import type { GeneratedPage, NormalizedPage, TransformResult } from "@/lib/types";

function pickText(values: string[], fallback: string) {
  return values.find((value) => value.trim().length > 0) || fallback;
}

function buildPage(name: string, page?: NormalizedPage): GeneratedPage {
  const slug = slugify(name);
  const safePage: NormalizedPage = page ?? {
    url: "",
    title: name,
    headings: [name],
    paragraphs: [name],
    images: [],
    html: ""
  };
  const title = pickText(safePage.headings, safePage.title);
  const subtitle = pickText(safePage.paragraphs, safePage.title);
  const heroImage = safePage.images[0] || "";
  const featureItems = (safePage.headings.slice(1, 4).length ? safePage.headings.slice(1, 4) : [safePage.title]).map(
    (heading, index) => ({
      title: heading,
      description: pickText(safePage.paragraphs.slice(index + 1), subtitle),
      image: safePage.images[index + 1] || heroImage
    })
  );
  const contentTitle = safePage.headings[4] || safePage.headings[1] || safePage.title;
  const contentText = pickText(safePage.paragraphs.slice(2), subtitle);
  const testimonialItems = safePage.paragraphs.slice(0, 3);

  return {
    slug,
    name,
    sections: [
      {
        type: "hero",
        title,
        subtitle,
        cta: safePage.headings[1] || "Learn More",
        image: heroImage
      },
      {
        type: "features",
        items: featureItems
      },
      {
        type: "content",
        title: contentTitle,
        text: contentText,
        image: safePage.images[featureItems.length + 1] || heroImage
      },
      {
        type: "testimonials",
        items: testimonialItems.length > 0 ? testimonialItems : [subtitle]
      },
      {
        type: "cta",
        text: pickText(safePage.paragraphs.slice(-2), subtitle),
        button: safePage.headings[2] || safePage.headings[1] || "Get Started"
      },
      {
        type: "footer",
        content: `${safePage.title} · ${safePage.url}`
      }
    ],
    improvements: [
      "Improved section spacing and alignment.",
      "Preserved original copy while clarifying visual hierarchy.",
      "Redistributed existing images across major sections.",
      "Strengthened mobile readability and CTA visibility."
    ],
    sourcePageUrl: safePage.url
  };
}

export function sampleTransformResult(url: string, pages: NormalizedPage[]): TransformResult {
  const firstPage = pages[0];
  const secondPage = pages[1] || pages[0];
  const home = buildPage(firstPage?.title || "Home", firstPage);
  const about = buildPage(secondPage?.title || "Page 2", secondPage);
  const navigation = [
    { label: home.name, slug: home.slug },
    { label: about.name, slug: about.slug }
  ];

  return {
    sessionId: crypto.randomUUID(),
    sourceUrl: url,
    crawledAt: new Date().toISOString(),
    pages,
    analysis: {
      summary:
        "The source website contains usable content and imagery, but the visual hierarchy, spacing rhythm, and responsive presentation can be upgraded without changing the underlying message.",
      detectedSections: [
        "Hero",
        "Features",
        "Content",
        "Testimonials",
        "Footer"
      ],
      layoutIssues: [
        "Sections do not feel clearly separated.",
        "Content blocks can appear visually dense."
      ],
      spacingProblems: [
        "Padding and vertical rhythm are inconsistent.",
        "Key content competes for attention."
      ],
      typographyProblems: [
        "Headings and body copy do not establish a clear hierarchy.",
        "Line lengths can reduce readability."
      ],
      uxIssues: [
        "Calls to action need stronger placement.",
        "The mobile layout benefits from clearer grouping."
      ],
      preservationNotes: [
        "Keep original wording intact wherever possible.",
        "Preserve and redistribute existing imagery across major sections."
      ]
    },
    structure: {
      pages: navigation.map((item) => item.label),
      navigation
    },
    generatedPages: {
      [home.slug]: home,
      [about.slug]: about
    }
  };
}
