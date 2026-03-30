import Link from "next/link";
import { cn } from "@/lib/utils";
import type { GeneratedPage, NavigationItem } from "@/lib/types";

export function SiteNavigation({
  page,
  navigation,
  sessionId
}: {
  page: GeneratedPage;
  navigation: NavigationItem[];
  sessionId: string;
}) {
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
          Modernized Preview
        </div>
        <div className="flex gap-3">
          {navigation.map((item) => (
            <Link
              key={item.slug}
              href={`/preview/${item.slug}?session=${sessionId}`}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                item.slug === page.slug
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
