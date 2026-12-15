import type { Metadata } from "next";
import Link from "next/link";
import { EXPERIENCES } from "@/data/experiences";

export const metadata: Metadata = {
  title: "North Pole Experiences",
  description:
    "Browse interactive stations across Santa's Village, Wish List, Good Deeds, Letters, Track Santa, and Card Studio.",
};

export default function ExperiencesIndexPage() {
  const available = EXPERIENCES.filter((e) => e.status === "available");
  const upcoming = EXPERIENCES.filter((e) => e.status === "planned");

  return (
    <section className="bg-[var(--color-page)] py-12 text-[var(--color-ink)] md:py-16">
      <div className="atlas-container space-y-12">
        <div className="border-b border-[var(--color-border)] pb-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
          >
            Back to homepage
          </Link>
          <h1
            className="mt-3 font-display text-[var(--color-green)]"
            style={{ fontSize: "var(--type-section)" }}
          >
            North Pole Stations &amp; Experiences
          </h1>
          <p className="prose-measure mt-3 text-base text-[var(--color-muted)]">
            Explore all destinations across our white-first Christmas
            Wonderland alongside keepsake print tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {available.map((exp) => (
            <article
              key={exp.slug}
              className="wonder-card flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--color-muted)]">
                    {exp.coordinates}
                  </span>
                  <span className="rounded-full bg-[var(--color-green-soft)] px-3 py-1 text-[var(--color-green)]">
                    Open
                  </span>
                </div>
                <h2 className="mt-4 font-display text-3xl text-[var(--color-green)]">
                  {exp.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {exp.description}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={exp.href}
                  className="btn-wonder-primary inline-flex min-h-11 items-center px-5 py-2.5 text-sm font-semibold"
                >
                  {exp.actionLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div id="upcoming" className="border-t border-[var(--color-border)] pt-10">
          <h2 className="font-display text-3xl text-[var(--color-green)]">
            Roadmap &amp; Seasonal Stations
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {upcoming.map((exp) => (
              <article
                key={exp.slug}
                className="wonder-card bg-[var(--color-surface-warm)] p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--color-muted)]">
                    {exp.coordinates}
                  </span>
                  <span className="font-semibold text-[var(--color-red)]">
                    {exp.actionLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-[var(--color-green)]">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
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
