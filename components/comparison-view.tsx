"use client";

import Link from "next/link";
import { getFeatureCards, getHeroSection } from "@/lib/page-sections";
import type { TransformResult } from "@/lib/types";

export function ComparisonView({
  result,
  activeSlug
}: {
  result: TransformResult;
  activeSlug: string;
}) {
  const page = result.generatedPages[activeSlug];
  const hero = page ? getHeroSection(page) : undefined;
  const features = page ? getFeatureCards(page) : [];

  return (
    <section className="grid gap-6 xl:grid-cols-2">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">Before</p>
            <h3 className="mt-2 text-2xl font-semibold">Original website</h3>
          </div>
          <Link
            href={result.sourceUrl}
            target="_blank"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75"
          >
            Open source
          </Link>
        </div>
        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950">
          <iframe
            title="Original website preview"
            src={result.sourceUrl}
            className="h-[540px] w-full bg-white"
            loading="lazy"
          />
        </div>
      </div>

      <div className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 to-indigo-400/10 p-6">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-100/70">After</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">Refactored redesign snapshot</h3>
        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-[#f4f6fb] p-5">
          <div className="rounded-[1.3rem] bg-white p-6 text-slate-900 shadow-sm">
            <div className="inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.25em] text-white">
              {page?.name}
            </div>
            <h4 className="mt-4 text-3xl font-semibold">{hero?.title}</h4>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">{hero?.subtitle}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {features.slice(0, 4).map((item) => (
                <div key={item.title} className="rounded-2xl bg-slate-100 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">features</p>
                  <p className="mt-2 text-sm font-medium text-slate-900">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
