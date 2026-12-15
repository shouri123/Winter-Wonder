import type { Metadata } from "next";
import Link from "next/link";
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
    <section className="bg-[var(--ground)] pt-16 pb-20 text-[var(--ink)] md:pt-24">
      <div className="atlas-container space-y-14">
        <div className="border-b border-[var(--line)] pb-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-[14px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--ink)]"
          >
            Back to homepage
          </Link>
          <h1
            className="mt-4 font-display font-extrabold text-[var(--ink)]"
            style={{
              fontSize: "var(--type-section)",
              lineHeight: 0.92,
              letterSpacing: 0,
            }}
          >
            North Pole Stations &amp; Experiences
          </h1>
          <p className="prose-measure mt-4 text-[17px] leading-[1.55] text-[var(--muted)]">
            Open studios and playable activities available today alongside
            upcoming Phase 6 and 7 stations on the 2026 roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {available.map((exp, idx) => (
            <article
              key={exp.slug}
              className={`flex flex-col justify-between rounded-[4px] border border-[var(--line)] p-7 ${
                idx === 0 ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[var(--muted)]">{exp.coordinates}</span>
                  <span className="rounded-[4px] border border-[var(--line)] px-2.5 py-0.5 font-semibold text-[var(--ink)]">
                    Open
                  </span>
                </div>
                <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)]">
                  {exp.title}
                </h2>
                <p className="mt-3 text-[17px] leading-[1.55] text-[var(--muted)]">
                  {exp.description}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={exp.href}
                  className="np-btn-outline inline-flex min-h-11 items-center px-5 py-2.5 text-[14px] font-semibold"
                >
                  {exp.actionLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div id="upcoming" className="border-t border-[var(--line)] pt-12">
          <h2 className="font-display text-4xl font-extrabold text-[var(--ink)]">
            Upcoming Roadmap (Phases 6 to 7)
          </h2>
          <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {upcoming.map((exp) => (
              <article
                key={exp.slug}
                className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-baseline"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-3xl font-extrabold text-[var(--ink)]">
                    {exp.title}
                  </h3>
                  <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
                    {exp.description}
                  </p>
                </div>
                <div className="shrink-0 text-[14px] text-[var(--muted)] sm:text-right">
                  <p className="font-semibold text-[var(--ink)]">
                    {exp.actionLabel}
                  </p>
                  <p>{exp.coordinates}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
