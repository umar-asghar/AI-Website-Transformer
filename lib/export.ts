import type { GeneratedPage, TransformResult } from "@/lib/types";
import { getCtaSection, getFooterSection, getHeroSection } from "@/lib/page-sections";

function renderPageTemplate(page: GeneratedPage) {
  const hero = getHeroSection(page);
  const cta = getCtaSection(page);
  const footer = getFooterSection(page);

  return `export default function ${page.name.replace(/\s+/g, "")}Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-4 text-sm uppercase tracking-[0.28em] text-cyan-300">${page.name}</p>
        <h1 className="max-w-3xl text-5xl font-semibold">${hero?.title || page.name}</h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">${hero?.subtitle || ""}</p>
        <button className="mt-8 rounded-full bg-cyan-300 px-6 py-3 font-medium text-slate-950">
          ${hero?.cta || cta?.button || "Learn More"}
        </button>
        <p className="mt-10 text-sm text-slate-400">${footer?.content || page.sourcePageUrl}</p>
      </section>
    </main>
  );
}
`;
}

export function buildExportBundle(result: TransformResult) {
  const files: Record<string, string> = {
    "README.md": `# Generated site\n\nSource: ${result.sourceUrl}\nGenerated pages: ${Object.keys(result.generatedPages).join(", ")}`,
    "data/site.json": JSON.stringify(result, null, 2)
  };

  for (const [slug, page] of Object.entries(result.generatedPages)) {
    files[`app/${slug}/page.tsx`] = renderPageTemplate(page);
  }

  return { files };
}
