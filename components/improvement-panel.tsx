import type { GeneratedPage } from "@/lib/types";

export function ImprovementPanel({ page }: { page: GeneratedPage }) {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/70">AI Improvement Layer</p>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Column title="Applied Improvements" items={page.improvements} />
        <Column
          title="Source Preservation"
          items={[
            "Original page content is retained and reorganized for readability.",
            "Existing imagery is reused across major sections.",
            "The page meaning and logical flow remain intact."
          ]}
        />
      </div>
    </section>
  );
}

function Column({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-5">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl bg-white/5 px-4 py-3 text-sm leading-6 text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
