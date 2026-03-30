"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ComparisonView } from "@/components/comparison-view";
import { ExportPanel } from "@/components/export-panel";
import { ImprovementPanel } from "@/components/improvement-panel";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { PreviewSite } from "@/components/preview-site";
import type { TransformResult } from "@/lib/types";

export function ResultsDashboard({ result }: { result: TransformResult }) {
  const slugs = Object.keys(result.generatedPages);
  const [activeSlug, setActiveSlug] = useState(slugs[0]);
  const activePage = result.generatedPages[activeSlug];

  const previewLinks = useMemo(
    () =>
      result.structure.navigation
        .filter((item) => result.generatedPages[item.slug])
        .map((item) => ({
          ...item,
          href: `/preview/${item.slug}?session=${result.sessionId}`
        })),
    [result]
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8 pb-16"
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">
                Generated Preview
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                Multi-page redesign concept
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {previewLinks.map((item) => (
                <button
                  key={item.slug}
                  onClick={() => setActiveSlug(item.slug)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    item.slug === activeSlug
                      ? "bg-white text-slate-950"
                      : "border border-white/10 bg-white/5 text-white/75"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/80">
            <PreviewSite
              page={activePage}
              navigation={result.structure.navigation.filter((item) => result.generatedPages[item.slug])}
              sessionId={result.sessionId}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">AI Analysis</p>
            <h3 className="mt-2 text-2xl font-semibold">What the system found</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{result.analysis.summary}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <MetricCard label="Detected Sections" items={result.analysis.detectedSections} />
              <MetricCard label="Layout Issues" items={result.analysis.layoutIssues} />
              <MetricCard label="Spacing Problems" items={result.analysis.spacingProblems} />
              <MetricCard label="Typography Problems" items={result.analysis.typographyProblems} />
              <MetricCard label="UX Issues" items={result.analysis.uxIssues} />
              <MetricCard label="Preservation Notes" items={result.analysis.preservationNotes} />
            </div>
          </div>

          <div className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 to-indigo-400/10 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-100/70">Sitemap</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {result.structure.navigation.map((item) => (
                <Link
                  key={item.slug}
                  href={`/preview/${item.slug}?session=${result.sessionId}`}
                  className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ComparisonView result={result} activeSlug={activeSlug} />
      <ImprovementPanel page={activePage} />
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <ExportPanel result={result} />
        <LeadCaptureForm projectId={result.sessionId} />
      </div>
    </motion.section>
  );
}

function MetricCard({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-4">
      <p className="text-xs uppercase tracking-[0.24em] text-white/45">{label}</p>
      <div className="mt-3 space-y-2">
        {items.slice(0, 3).map((item) => (
          <p key={item} className="text-sm leading-6 text-slate-200">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
