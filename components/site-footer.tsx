import { getFooterSection } from "@/lib/page-sections";
import type { GeneratedPage } from "@/lib/types";

export function SiteFooter({ page }: { page: GeneratedPage }) {
  const footer = getFooterSection(page);

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <div>{footer?.content || page.sourcePageUrl}</div>
        <div className="flex flex-wrap gap-4">
          <span>Refactored preview</span>
          <span>{page.name}</span>
        </div>
      </div>
    </footer>
  );
}
