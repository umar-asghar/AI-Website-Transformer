"use client";

import { motion } from "framer-motion";
import { getHeroSection } from "@/lib/page-sections";
import type { GeneratedPage } from "@/lib/types";

export function SiteHero({ page }: { page: GeneratedPage }) {
  const hero = getHeroSection(page);

  if (!hero) {
    return null;
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(122,230,211,0.5),_transparent_28%),radial-gradient(circle_at_80%_20%,_rgba(92,102,255,0.22),_transparent_25%)]" />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-xs uppercase tracking-[0.28em] text-white">
            {page.name}
          </div>
          <h1 className="mt-6 max-w-2xl text-5xl font-semibold tracking-tight sm:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{hero.subtitle}</p>
          <button className="mt-8 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
            {hero.cta}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid gap-4 rounded-[2rem] border border-white bg-white/75 p-6 shadow-xl"
        >
          {hero.image ? (
            <img
              src={hero.image}
              alt={hero.title}
              className="h-full min-h-[320px] w-full rounded-[1.5rem] object-cover"
              loading="lazy"
            />
          ) : null}
          <div className="grid gap-3">
            {page.improvements.slice(0, 3).map((item) => (
              <div key={item} className="rounded-[1.5rem] bg-slate-100 p-4">
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
