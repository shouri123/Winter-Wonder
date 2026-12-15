"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { Feather, Mail, MapPin, MessageSquarePlus, Send } from "lucide-react";
import type { MemoryPostcard } from "@/types/content";
import { useStoredState } from "@/lib/useStoredState";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/ToastProvider";

interface MemoriesWallProps {
  initialMemories: MemoryPostcard[];
  externalModalOpen?: boolean;
  onExternalModalClose?: () => void;
}

const EMPTY_MEMORIES: MemoryPostcard[] = [];

const isMemoryArray = (v: unknown): v is MemoryPostcard[] =>
  Array.isArray(v) &&
  v.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as MemoryPostcard).id === "string" &&
      typeof (item as MemoryPostcard).name === "string" &&
      typeof (item as MemoryPostcard).city === "string" &&
      typeof (item as MemoryPostcard).story === "string"
  );

export function MemoriesWall({
  initialMemories,
  externalModalOpen = false,
  onExternalModalClose,
}: MemoriesWallProps) {
  const nameId = useId();
  const cityId = useId();
  const storyId = useId();

  const [localMemories, setLocalMemories] = useStoredState<MemoryPostcard[]>(
    "ww:memories",
    EMPTY_MEMORIES,
    isMemoryArray
  );

  const [localOpen, setLocalOpen] = useState(false);
  const [mode, setMode] = useState<"memory" | "letter">("memory");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [story, setStory] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const { showToast } = useToast();

  const isDialogOpen = localOpen || externalModalOpen;

  const openModal = (nextMode: "memory" | "letter") => {
    setMode(nextMode);
    setFormError(null);
    setLocalOpen(true);
  };

  const closeModal = () => {
    setLocalOpen(false);
    onExternalModalClose?.();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim().slice(0, 50);
    const cleanCity = city.trim().slice(0, 60);
    const cleanStory = story.trim().slice(0, 260);

    if (!cleanName || !cleanCity || !cleanStory) {
      setFormError("Please fill in your name, city, and winter story.");
      return;
    }

    const entry: MemoryPostcard = {
      id: `local-${Date.now()}`,
      name: cleanName,
      city: cleanCity,
      story: cleanStory,
      kind: externalModalOpen ? "letter" : mode,
      timestampLabel: "Saved on this device",
      isLocalUserPost: true,
    };

    setLocalMemories((prev) => [entry, ...prev]);
    setName("");
    setCity("");
    setStory("");
    setFormError(null);
    closeModal();
    showToast({
      title: "Saved on this device",
      message: "Your seasonal note was pinned locally to the wall.",
      tone: "success",
    });
  };

  const allEntries = [...localMemories, ...initialMemories];

  return (
    <section
      id="memories"
      className="border-t border-[var(--color-border)] bg-[var(--np-midnight)] py-16 text-[var(--np-snow)] md:py-24"
    >
      <div className="atlas-container space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--np-gold)]">
              Community &amp; Postcards
            </span>
            <h2
              className="mt-2 font-display leading-tight text-[var(--np-snow)]"
              style={{ fontSize: "var(--type-display-md)" }}
            >
              Shared Memories &amp; North Pole Wall
            </h2>
            <p className="mt-2 max-w-prose text-sm text-[var(--np-snow-muted)] md:text-base">
              Read winter postcards from around the map, or add your own
              memory or Santa letter locally on this device.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openModal("memory")}
              className="snow-cta inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--np-crimson-hover)]"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              Share Your Experience
            </button>

            <Link
              href="/experiences/card-studio"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--np-gold)]/60 bg-[var(--np-surface)] px-5 py-3 text-sm font-semibold text-[var(--np-gold)] hover:bg-[var(--np-surface-high)]"
            >
              <Feather className="h-4 w-4" aria-hidden="true" />
              Design a Printable Card
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allEntries.map((item) => {
            const isLetter = item.kind === "letter";
            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between gap-5 rounded-[var(--radius-feature)] border p-6 shadow-xl ${
                  isLetter
                    ? "border-[var(--np-gold)]/50 bg-[var(--np-parchment)] text-[var(--np-parchment-ink)]"
                    : "border-[var(--color-border)] bg-[var(--np-surface)]/85 text-[var(--np-snow)] backdrop-blur-md"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isLetter
                          ? "text-[var(--np-crimson)]"
                          : "text-[var(--np-gold)]"
                      }`}
                    >
                      {isLetter ? (
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.city}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isLetter
                          ? "text-[var(--np-parchment-muted)]"
                          : "text-[var(--np-snow-muted)]"
                      }`}
                    >
                      {item.timestampLabel}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl ${
                      isLetter
                        ? "text-[var(--np-crimson)]"
                        : "text-[var(--np-snow)]"
                    }`}
                  >
                    {isLetter ? "Dear Santa..." : item.name}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isLetter
                        ? "text-[var(--np-parchment-ink)]"
                        : "text-[var(--np-snow-muted)]"
                    }`}
                  >
                    &ldquo;{item.story}&rdquo;
                  </p>
                </div>

                <footer
                  className={`flex items-center justify-between border-t pt-3 text-xs ${
                    isLetter
                      ? "border-[var(--np-parchment-muted)]/20 text-[var(--np-parchment-muted)]"
                      : "border-[var(--color-border)] text-[var(--np-snow-muted)]"
                  }`}
                >
                  <span className="font-semibold">{item.name}</span>
                  <span
                    className={`font-mono ${
                      isLetter
                        ? "text-[var(--np-crimson)]"
                        : "text-[var(--np-evergreen-bright)]"
                    }`}
                  >
                    {item.kind === "letter"
                      ? "Santa Mail"
                      : item.kind === "tradition"
                      ? "Tradition"
                      : "Memory"}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog
        open={isDialogOpen}
        onClose={closeModal}
        title={
          externalModalOpen || mode === "letter"
            ? "Write a Letter to Santa"
            : "Share Your Holiday Experience"
        }
        description="Saved privately on your device only — never transmitted to an external server."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor={nameId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--np-snow)]"
            >
              Your Name
            </label>
            <input
              id={nameId}
              type="text"
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maya from Montreal"
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)] px-3.5 py-2 text-sm text-[var(--np-snow)]"
            />
          </div>

          <div>
            <label
              htmlFor={cityId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--np-snow)]"
            >
              City or Region
            </label>
            <input
              id={cityId}
              type="text"
              maxLength={60}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Montreal, Canada"
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)] px-3.5 py-2 text-sm text-[var(--np-snow)]"
            />
          </div>

          <div>
            <label
              htmlFor={storyId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--np-snow)]"
            >
              Your Holiday Story or Wish
            </label>
            <textarea
              id={storyId}
              rows={3}
              maxLength={260}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Share a favorite winter tradition or seasonal wish..."
              className="mt-1.5 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--np-midnight-deep)] px-3.5 py-2 text-sm text-[var(--np-snow)]"
            />
          </div>

          {formError ? (
            <p role="alert" className="text-xs text-[var(--color-danger)]">
              {formError}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="min-h-11 rounded-full border border-[var(--color-border)] px-4 py-2 text-xs font-semibold text-[var(--np-snow-muted)] hover:text-[var(--np-snow)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="snow-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--np-crimson-hover)]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Save to Wall
            </button>
          </div>
        </form>
      </Dialog>
    </section>
  );
}
