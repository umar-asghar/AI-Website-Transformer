"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RecentProjects } from "@/components/recent-projects";
import { ResultsDashboard } from "@/components/results-dashboard";
import type { TransformResult } from "@/lib/types";

const steps = [
  "Extracting pages",
  "Analyzing UX",
  "Generating new structure",
  "Building UI"
];

export function HomeClient() {
  const [url, setUrl] = useState("");
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TransformResult | null>(null);

  useEffect(() => {
    if (!isLoading) {
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((current) => Math.min(current + Math.random() * 12, 92));
    }, 700);

    return () => window.clearInterval(interval);
  }, [isLoading]);

  const activeStep = useMemo(() => {
    if (progress < 25) return 0;
    if (progress < 50) return 1;
    if (progress < 75) return 2;
    return 3;
  }, [progress]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.info("[client] transform submit started", { url });
    setError(null);
    setResult(null);
    setProgress(8);
    setIsLoading(true);

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url })
      });
      console.info("[client] transform response received", { status: response.status });

      const data = await response.json();
      console.info("[client] transform payload parsed", {
        ok: response.ok,
        hasSessionId: Boolean(data.sessionId)
      });

      if (!response.ok) {
        const detailParts = [
          data.error || "Transformation failed.",
          data.code ? `Code: ${data.code}` : null,
          data.hint || null
        ].filter(Boolean);

        throw new Error(detailParts.join(" "));
      }

      setProgress(100);
      localStorage.setItem(`transform:${data.sessionId}`, JSON.stringify(data));
      setResult(data);
      console.info("[client] transform completed", { sessionId: data.sessionId });
    } catch (submitError) {
      console.error("[client] transform failed", submitError);
      setError(submitError instanceof Error ? submitError.message : "Transformation failed.");
    } finally {
      console.info("[client] transform submit finished");
      setIsLoading(false);
    }
  }

  return (
    <main className="grid-pattern min-h-screen overflow-hidden">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 text-xs uppercase tracking-[0.3em] text-white/60 backdrop-blur">
          AI Full Website Transformer
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75">
              Multi-page redesigns, AI analysis, export-ready concepts
            </div>
            <h1 className="bg-gradient-to-r from-white via-white to-cyan-200 bg-clip-text text-5xl font-semibold tracking-tight text-transparent sm:text-7xl">
              Turn any outdated website into a modern, high-converting experience
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Paste a URL and generate a cleaner structure, modern page concepts, live previews,
              and a downloadable starter code bundle.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="mt-12 flex w-full max-w-3xl flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-glow backdrop-blur sm:flex-row"
          >
            <input
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com"
              className="h-16 flex-1 rounded-[1.4rem] border border-white/10 bg-slate-950/60 px-5 text-base text-white outline-none placeholder:text-white/35"
              required
            />
            <button
              type="submit"
              disabled={isLoading}
              className="h-16 rounded-[1.4rem] bg-gradient-to-r from-cyan-300 to-indigo-400 px-8 text-base font-semibold text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              Transform Website
            </button>
          </motion.form>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-10 w-full max-w-3xl rounded-[2rem] border border-white/10 bg-white/5 p-6 text-left backdrop-blur"
              >
                <div className="mb-4 flex items-center justify-between text-sm text-white/70">
                  <span>Transformation in progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/10">
                  <motion.div
                    className="h-3 rounded-full bg-gradient-to-r from-cyan-300 to-indigo-400"
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-6 grid gap-3">
                  {steps.map((step, index) => (
                    <div
                      key={step}
                      className={`rounded-2xl border px-4 py-3 text-sm ${
                        index <= activeStep
                          ? "border-cyan-300/40 bg-cyan-300/10 text-white"
                          : "border-white/10 bg-white/5 text-white/45"
                      }`}
                    >
                      {step}
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {error ? (
            <div className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-4 text-sm text-red-100">
              {error}
            </div>
          ) : null}
        </div>

        <RecentProjects key={result?.sessionId || "recent-projects"} />
        {result ? <ResultsDashboard result={result} /> : null}
      </section>
    </main>
  );
}
