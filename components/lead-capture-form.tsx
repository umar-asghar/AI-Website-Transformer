"use client";

import { useState } from "react";

export function LeadCaptureForm({ projectId }: { projectId?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          business: formData.get("business"),
          projectId
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Lead capture failed.");
      }

      setSubmitted(true);
      event.currentTarget.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Lead capture failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 to-indigo-400/10 p-6">
      <p className="text-sm uppercase tracking-[0.25em] text-cyan-100/70">Monetization UI</p>
      <h3 className="mt-2 text-2xl font-semibold text-white">Get this website for $50</h3>
      <p className="mt-3 text-sm leading-7 text-slate-200">
        Capture a lead right inside the concept and turn generated redesigns into a simple productized service.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          name="name"
          required
          placeholder="Your name"
          className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 px-4 text-white placeholder:text-white/45"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email address"
          className="h-12 w-full rounded-2xl border border-white/10 bg-white/10 px-4 text-white placeholder:text-white/45"
        />
        <textarea
          name="business"
          required
          placeholder="Business name"
          className="min-h-28 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-white/45"
        />
        <button
          disabled={isSubmitting}
          className="w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 disabled:opacity-70"
        >
          Get this website for $50
        </button>
      </form>

      {submitted ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white">
          Lead captured and saved. You can now wire this endpoint into a CRM later.
        </div>
      ) : null}
      {error ? (
        <div className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
          {error}
        </div>
      ) : null}
    </section>
  );
}
