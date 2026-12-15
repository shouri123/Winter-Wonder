import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { EXPERIENCES } from "@/data/experiences";

export const metadata: Metadata = {
  title: "North Pole Experiences",
  description:
    "Browse interactive stations and upcoming seasonal experiences across Winter Wonder 2026.",
};

export default function ExperiencesIndexPage() {
  const available = EXPERIENCES.filter((e) => e.status === "available");
  const upcoming = EXPERIENCES.filter((e) => e.status === "planned");

  return (
    <section className="bg-[var(--np-midnight)] py-12 text-[var(--np-snow)] md:py-20">
      <div className="atlas-container space-y-14">
        <div className="border-b border-[var(--color-border)] pb-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--np-gold)] hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to homepage
          </Link>
          <h1
            className="mt-3 font-display leading-none tracking-tight text-[var(--np-gold)]"
            style={{ fontSize: "var(--type-display-lg)" }}
          >
            North Pole Stations &amp; Experiences
          </h1>
          <p className="prose-measure mt-3 text-sm text-[var(--np-snow-muted)] md:text-base">
            Open studios and playable activities available today alongside
            upcoming Phase 6–7 stations on the 2026 roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {available.map((exp) => (
            <article
              key={exp.slug}
              className="flex flex-col justify-between rounded-[var(--radius-feature)] border border-[var(--color-gold-border)] bg-[var(--np-surface)] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--np-evergreen-bright)]">
                    {exp.coordinates}
                  </span>
                  <span className="rounded-full bg-[var(--np-crimson)] px-3 py-1 text-xs font-semibold text-white">
                    Open
                  </span>
                </div>
                <h2 className="mt-4 font-display text-3xl text-[var(--np-snow)]">
                  {exp.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--np-snow-muted)]">
                  {exp.description}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={exp.href}
                  className="snow-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--np-crimson-hover)]"
                >
                  {exp.actionLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div id="upcoming" className="border-t border-[var(--color-border)] pt-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--np-gold)]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Upcoming Roadmap (Phases 6–7)
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {upcoming.map((exp) => (
              <article
                key={exp.slug}
                className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--np-surface)]/55 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--np-snow-muted)]">
                    {exp.coordinates}
                  </span>
                  <span className="font-mono text-xs text-[var(--np-gold)]">
                    {exp.actionLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-[var(--np-snow)]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--np-snow-muted)]">
                  {exp.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
