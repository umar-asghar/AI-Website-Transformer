"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { TransformSummary } from "@/lib/types";

export function RecentProjects() {
  const [projects, setProjects] = useState<TransformSummary[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function loadProjects() {
      try {
        const response = await fetch("/api/projects");
        const data = await response.json();
        if (!cancelled) {
          setProjects(data.projects ?? []);
        }
      } catch {
        if (!cancelled) {
          setProjects([]);
        }
      }
    }

    void loadProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto mt-10 w-full max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">Recent Projects</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Reopen saved transformations</h2>
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {projects.slice(0, 6).map((project) => (
          <Link
            key={project.sessionId}
            href={`/preview/${project.previewSlug}?project=${project.sessionId}`}
            className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-4 transition hover:border-cyan-300/30"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">{project.crawledAt.slice(0, 10)}</p>
            <h3 className="mt-3 text-lg font-semibold text-white">{project.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{project.sourceUrl}</p>
            <p className="mt-4 text-xs text-cyan-200/80">
              {project.generatedPageCount} generated pages from {project.pageCount} crawled pages
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
