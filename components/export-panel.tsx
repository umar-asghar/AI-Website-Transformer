"use client";

import JSZip from "jszip";
import { useState } from "react";
import type { TransformResult } from "@/lib/types";

export function ExportPanel({ result }: { result: TransformResult }) {
  const [copied, setCopied] = useState(false);
  const previewSlug =
    result.structure.navigation.find((item) => result.generatedPages[item.slug])?.slug ||
    Object.keys(result.generatedPages)[0] ||
    "home";

  async function downloadZip() {
    if (!result.exportBundle) return;

    const zip = new JSZip();
    for (const [path, content] of Object.entries(result.exportBundle.files)) {
      zip.file(path, content);
    }

    const blob = await zip.generateAsync({ type: "blob" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `website-transform-${result.sessionId}.zip`;
    link.click();
    URL.revokeObjectURL(href);
  }

  async function copyJson() {
    await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">Export System</p>
      <h3 className="mt-2 text-2xl font-semibold text-white">Take the generated site with you</h3>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
        Download a zip containing generated starter files, or copy the structured result to feed
        into your own builder pipeline.
      </p>
      <p className="mt-2 text-sm text-cyan-200/80">
        Shareable preview: `/preview/${previewSlug}?project=${result.sessionId}`
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <button
          onClick={downloadZip}
          className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
        >
          Download Generated Code
        </button>
        <button
          onClick={copyJson}
          className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
        >
          {copied ? "Copied" : "Copy Structured JSON"}
        </button>
      </div>
      <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-4">
        <p className="text-xs uppercase tracking-[0.25em] text-white/40">Included Files</p>
        <div className="mt-3 grid gap-2 text-sm text-slate-300">
          {Object.keys(result.exportBundle?.files ?? {}).map((path) => (
            <div key={path}>{path}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
