import Link from "next/link";
import { Compass, Gamepad2, Home, TreePine } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[68vh] items-center bg-[var(--color-page)] py-16 text-[var(--color-ink)]">
      <div className="atlas-container flex flex-col items-center text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)] text-[var(--color-red)] shadow-[var(--shadow-soft)]">
          <TreePine className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-red)]">
          404 · Trail Covered in Snow
        </p>
        <h1
          className="mt-2 font-hero-display font-bold text-[var(--color-green-deep)]"
          style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
        >
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--color-muted)]">
          That lantern path doesn&apos;t exist in Winter Wonder. Jump right back
          into the main wonderland or pick a snowy destination below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 text-sm font-semibold"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Winter Wonder</span>
          </Link>
          <Link
            href="/village"
            className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 text-sm font-semibold"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Santa&apos;s Village</span>
          </Link>
          <Link
            href="/arcade"
            className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 text-sm font-semibold"
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            <span>Games Arcade</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
