"use client";

import React, { useId, useState } from "react";
import { CheckCircle2, Mail, Stamp, Trash2 } from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";
import { useToast } from "@/components/ui/ToastProvider";
import { useStoredState } from "@/lib/useStoredState";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import type { SantaLetterEntry, WishItem } from "@/data/wonderland";

const EMPTY_LETTERS: SantaLetterEntry[] = [];
const EMPTY_WISHES: WishItem[] = [];

const isLetterArray = (v: unknown): v is SantaLetterEntry[] =>
  Array.isArray(v) &&
  v.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as SantaLetterEntry).id === "string" &&
      typeof (item as SantaLetterEntry).displayName === "string" &&
      typeof (item as SantaLetterEntry).message === "string"
  );

const isWishArray = (v: unknown): v is WishItem[] =>
  Array.isArray(v) &&
  v.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as WishItem).title === "string"
  );

export function LettersStudio() {
  const nameId = useId();
  const ageId = useId();
  const subjectId = useId();
  const msgId = useId();

  const [savedLetters, setSavedLetters] = useStoredState<SantaLetterEntry[]>(
    "ww:santa-letters",
    EMPTY_LETTERS,
    isLetterArray
  );
  const [savedWishes] = useStoredState<WishItem[]>(
    "ww:wishlist",
    EMPTY_WISHES,
    isWishArray
  );

  const [displayName, setDisplayName] = useState("");
  const [age, setAge] = useState("");
  const [subject, setSubject] = useState("Winter Wishes & Kindness Update");
  const [message, setMessage] = useState("");
  const [includeWishes, setIncludeWishes] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sealedBanner, setSealedBanner] = useState<SantaLetterEntry | null>(
    null
  );
  const [waxSealPressed, setWaxSealPressed] = useState(false);
  const { showToast } = useToast();
  const { completeActivity } = useWonderlandProgress();

  const handleSaveLetter = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = displayName.trim().slice(0, 40);
    const cleanMsg = message.trim().slice(0, 400);
    if (!cleanName || !cleanMsg) {
      setErrorMsg("Please add your name (or nickname) and write your letter message.");
      return;
    }

    const entry: SantaLetterEntry = {
      id: `letter-${Date.now()}`,
      displayName: cleanName,
      age: age.trim().slice(0, 10) || undefined,
      subject: subject.trim().slice(0, 60) || "North Pole Greeting",
      message: cleanMsg,
      attachedWishCount: includeWishes ? savedWishes.length : 0,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "saved-locally",
    };

    setSavedLetters((prev) => [entry, ...prev]);
    completeActivity("write-letter", 20);
    setSealedBanner(entry);
    setErrorMsg(null);
    setMessage("");
    showToast({
      title: "Letter sealed on your device",
      message: "Kept locally in your browser stationery shelf.",
      tone: "success",
    });
  };

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="North Pole Post Office"
        title="A Letter"
        accentWord="to Santa"
        description="Write a seasonal note on warm cream stationery, watch your folded preview update in real time, and seal it in a festive keepsake envelope saved privately on this device."
        imageSrc="/images/wonderland/letters-stationery.webp"
        imageAlt="Crimson North Pole mailbox dusted with snow holding cream wax-sealed envelopes"
        imageAspectClass="aspect-square"
        actions={
          <a
            href="#letter-desk"
            className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Compose Your Letter
          </a>
        }
      />

      <section id="letter-desk" className="py-16">
        <div className="atlas-container space-y-12">
          <SectionHeading
            eyebrow="Stationery Composer & Live Preview"
            title="Write & Seal Your Letter"
            description="No personal address, email, or external delivery is ever collected—your letter stays right on this device."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Composer */}
            <form
              onSubmit={handleSaveLetter}
              className="wonder-card space-y-5 p-6 md:p-8 lg:col-span-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
                  >
                    Your Name or Nickname *
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    maxLength={40}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Leo or Maya"
                    className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor={ageId}
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]"
                  >
                    Age (Optional)
                  </label>
                  <input
                    id={ageId}
                    type="text"
                    maxLength={10}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={subjectId}
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
                >
                  Subject or Note Greeting
                </label>
                <input
                  id={subjectId}
                  type="text"
                  maxLength={60}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor={msgId}
                    className="font-semibold uppercase tracking-wider text-[var(--color-green)]"
                  >
                    Letter Message *
                  </label>
                  <span className="tabular-nums text-[var(--color-muted)]">
                    {message.length} / 400
                  </span>
                </div>
                <textarea
                  id={msgId}
                  rows={5}
                  maxLength={400}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Dear Santa, thank you for bringing cozy winter wonder to our neighborhood..."
                  className="mt-1.5 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
                />
              </div>

              {savedWishes.length > 0 ? (
                <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-4 py-2.5 text-sm text-[var(--color-ink)]">
                  <input
                    type="checkbox"
                    checked={includeWishes}
                    onChange={(e) => setIncludeWishes(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-red)]"
                  />
                  <span>
                    Include summary of my saved Wish List ({savedWishes.length}{" "}
                    items)
                  </span>
                </label>
              ) : null}

              <p className="rounded-[var(--radius-input)] bg-[var(--color-green-soft)] px-4 py-2.5 text-xs text-[var(--color-green)]">
                Privacy notice: Saved only in this browser&apos;s local storage as
                a personal draft/keepsake—never transmitted over email or postal
                mail.
              </p>

              {errorMsg ? (
                <p role="alert" className="text-xs font-medium text-[var(--color-danger)]">
                  {errorMsg}
                </p>
              ) : null}

              <button
                type="submit"
                className="btn-wonder-primary inline-flex min-h-12 w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Save &amp; Seal Keepsake Letter
              </button>
            </form>

            {/* Right Cream Stationery Preview */}
            <RevealOnScroll className="lg:col-span-6 space-y-5">
              <div className="stationery-trim rounded-[var(--radius-feature)] shadow-[var(--shadow-soft)]">
                <article
                  aria-label="Live letter preview"
                  className="flex min-h-[420px] flex-col justify-between gap-6 rounded-[16px] bg-[var(--color-surface-warm)] p-7 md:p-9"
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border-strong)] pb-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                          North Pole Post, Stationery Preview
                        </p>
                        <h3 className="mt-1 font-display text-3xl text-[var(--color-green)]">
                          {subject.trim() || "North Pole Greeting"}
                        </h3>
                      </div>

                      {/* Postal Stamp Detail */}
                      <span
                        aria-hidden="true"
                        className="inline-flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-[4px] border-2 border-dashed border-[var(--color-red)] bg-white text-[var(--color-red)]"
                      >
                        <Stamp className="h-5 w-5" />
                        <span className="mt-0.5 text-[9px] font-bold">DEC 25</span>
                      </span>
                    </div>

                    <p className="font-display text-2xl italic text-[var(--color-red)]">
                      Dear Santa Claus,
                    </p>

                    <p className="min-h-[120px] whitespace-pre-line text-base leading-relaxed text-[var(--color-ink)]">
                      {message.trim() ||
                        "Your handwritten greeting will appear here as you compose it on the left."}
                    </p>

                    {includeWishes && savedWishes.length > 0 ? (
                      <div className="rounded-[var(--radius-tight)] border border-[var(--color-border-strong)] bg-white/75 p-3.5 text-xs text-[var(--color-muted)]">
                        <strong className="font-semibold text-[var(--color-green)]">
                          P.S. Wish List highlights ({savedWishes.length}):
                        </strong>{" "}
                        {savedWishes
                          .slice(0, 3)
                          .map((w) => w.title)
                          .join(", ")}
                        {savedWishes.length > 3 ? " and more" : ""}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex items-end justify-between border-t border-[var(--color-border-strong)] pt-4">
                    <div>
                      <p className="text-xs text-[var(--color-muted)]">
                        Warmly signed,
                      </p>
                      <p className="font-display text-3xl text-[var(--color-green)]">
                        {displayName.trim() || "Your Name"}
                        {age.trim() ? `, Age ${age.trim()}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWaxSealPressed((v) => !v)}
                      aria-pressed={waxSealPressed}
                      aria-label={
                        waxSealPressed
                          ? "North Pole wax seal stamped"
                          : "Stamp North Pole wax seal"
                      }
                      className={`inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 text-xs font-bold shadow-sm transition-all duration-200 ${
                        waxSealPressed
                          ? "scale-110 border-[var(--color-gold)] bg-[var(--color-red-deep)] text-[var(--color-gold-bright)] ring-4 ring-[var(--color-red)]/20"
                          : "border-[var(--color-red-deep)] bg-[var(--color-red)] text-white hover:scale-105"
                      }`}
                    >
                      {waxSealPressed ? "★ NP" : "NP"}
                    </button>
                  </div>
                </article>
              </div>

              {/* Animated Confirmation State */}
              {sealedBanner ? (
                <div
                  role="status"
                  className="flex items-start gap-4 rounded-[var(--radius-card)] border border-[var(--color-green)] bg-[var(--color-green-soft)] p-5 text-[var(--color-green)]"
                >
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold">
                      Keepsake sealed cleanly inside a crimson envelope on this
                      device!
                    </p>
                    <p className="text-xs opacity-90">
                      Signed by {sealedBanner.displayName} ({sealedBanner.createdAt}
                      ). Saved locally in browser storage—not transmitted online.
                    </p>
                  </div>
                </div>
              ) : null}
            </RevealOnScroll>
          </div>

          {/* Saved Keepsake Letters Shelf */}
          {savedLetters.length > 0 ? (
            <div className="space-y-4 border-t border-[var(--color-border)] pt-10">
              <h3 className="font-display text-3xl text-[var(--color-green)]">
                Saved Stationery Drafts on This Device ({savedLetters.length})
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {savedLetters.map((letter) => (
                  <article
                    key={letter.id}
                    className="wonder-card flex flex-col justify-between gap-3 bg-[var(--color-surface-warm)] p-5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--color-red)]">
                          {letter.subject}
                        </span>
                        <span className="text-[var(--color-muted)]">
                          {letter.createdAt} · Saved locally
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                        {letter.message}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-xs">
                      <span className="font-semibold text-[var(--color-green)]">
                        — {letter.displayName}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSavedLetters((prev) =>
                            prev.filter((item) => item.id !== letter.id)
                          )
                        }
                        aria-label={`Delete letter by ${letter.displayName}`}
                        className="inline-flex min-h-10 items-center gap-1 text-[var(--color-danger)] hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
