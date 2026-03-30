"use client";

import { motion } from "framer-motion";
import { getContentSections, getFeatureCards, getTestimonialsSection } from "@/lib/page-sections";
import type { GeneratedPage } from "@/lib/types";

export function SiteSections({ page }: { page: GeneratedPage }) {
  const features = getFeatureCards(page);
  const contentSections = getContentSections(page);
  const testimonials = getTestimonialsSection(page);

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      {features.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-52 w-full object-cover"
                  loading="lazy"
                />
              ) : null}
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">features</p>
                <h2 className="mt-4 text-2xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        {contentSections.map((section, index) => (
          <motion.div
            key={`${section.title}-${index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
          >
            {section.image ? (
              <img
                src={section.image}
                alt={section.title}
                className="h-56 w-full object-cover"
                loading="lazy"
              />
            ) : null}
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{section.type}</p>
              <h2 className="mt-4 text-2xl font-semibold">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {testimonials?.items.length ? (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">testimonials</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {testimonials.items.map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      ) : null}
    </section>
  );
}
