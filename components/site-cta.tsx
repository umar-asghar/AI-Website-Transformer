"use client";

import { motion } from "framer-motion";
import { getCtaSection } from "@/lib/page-sections";
import type { GeneratedPage } from "@/lib/types";

export function SiteCta({ page }: { page: GeneratedPage }) {
  const cta = getCtaSection(page);

  if (!cta) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <div className="rounded-[2rem] bg-slate-900 px-8 py-10 text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">Call To Action</p>
            <h3 className="mt-4 text-3xl font-semibold">{cta.button}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{cta.text}</p>
          </div>
          <button className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950">
            {cta.button}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
