"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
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
  const [leadEntry, ...otherEntries] = allEntries;

  return (
    <section
      id="memories"
      className="border-b border-[var(--line)] bg-[var(--ground)] pt-20 pb-16 text-[var(--ink)] md:pt-28 md:pb-24"
    >
      <div className="atlas-container space-y-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              className="font-display font-extrabold text-[var(--ink)]"
              style={{
                fontSize: "var(--type-section)",
                lineHeight: 0.92,
                letterSpacing: 0,
              }}
            >
              Shared Memories &amp; North Pole Wall
            </h2>
            <p className="mt-4 max-w-prose text-[17px] leading-[1.55] text-[var(--muted)]">
              Read winter postcards from readers across six cities, or pin your
              own seasonal memory and Santa letter privately on this device.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => openModal("memory")}
              className="np-btn-outline inline-flex min-h-11 items-center px-5 py-2.5 text-[14px] font-semibold"
            >
              Share Your Experience
            </button>

            <Link
              href="/experiences/card-studio"
              className="np-btn-outline inline-flex min-h-11 items-center px-5 py-2.5 text-[14px] font-semibold"
            >
              Design a Printable Card
            </Link>
          </div>
        </div>

        {/* Asymmetric Lead Dispatch (5 cols) + Divided Ledger List (7 cols) */}
        <div className="grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-10 lg:grid-cols-12">
          {leadEntry ? (
            <article className="flex flex-col justify-between gap-6 rounded-[4px] border border-[var(--line)] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-[var(--muted)]">
                  <span className="font-semibold text-[var(--ink)]">
                    {leadEntry.city}
                  </span>
                  <span>{leadEntry.timestampLabel}</span>
                </div>

                <h3 className="font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)]">
                  {leadEntry.kind === "letter" ? "Dear Santa..." : leadEntry.name}
                </h3>

                <p className="text-[17px] leading-[1.55] text-[var(--muted)]">
                  &ldquo;{leadEntry.story}&rdquo;
                </p>
              </div>

              <footer className="flex items-center justify-between border-t border-[var(--line)] pt-4 text-[14px]">
                <span className="font-semibold text-[var(--ink)]">
                  {leadEntry.name}
                </span>
                <span className="text-[var(--muted)]">
                  {leadEntry.kind === "letter"
                    ? "Santa Mail"
                    : leadEntry.kind === "tradition"
                    ? "Tradition"
                    : "Memory"}
                </span>
              </footer>
            </article>
          ) : null}

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-7">
            {otherEntries.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="space-y-1.5 sm:max-w-[75%]">
                  <div className="flex flex-wrap items-baseline gap-3 text-[14px]">
                    <span className="font-bold text-[var(--ink)]">
                      {item.city}
                    </span>
                    <span className="text-[var(--muted)]">
                      {item.kind === "letter" ? "Dear Santa..." : item.name}
                    </span>
                  </div>
                  <p className="text-[17px] leading-[1.55] text-[var(--muted)]">
                    &ldquo;{item.story}&rdquo;
                  </p>
                </div>

                <div className="shrink-0 text-[14px] text-[var(--muted)] sm:text-right">
                  <p className="font-semibold text-[var(--ink)]">{item.name}</p>
                  <p>{item.timestampLabel}</p>
                </div>
              </article>
            ))}
          </div>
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
        description="Saved privately on your device only, never transmitted to an external server."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor={nameId}
              className="block text-[14px] font-semibold text-[var(--ink)]"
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
              className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3.5 py-2 text-[17px] text-[var(--ink)]"
            />
          </div>

          <div>
            <label
              htmlFor={cityId}
              className="block text-[14px] font-semibold text-[var(--ink)]"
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
              className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3.5 py-2 text-[17px] text-[var(--ink)]"
            />
          </div>

          <div>
            <label
              htmlFor={storyId}
              className="block text-[14px] font-semibold text-[var(--ink)]"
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
              className="mt-1.5 w-full rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3.5 py-2 text-[17px] text-[var(--ink)]"
            />
          </div>

          {formError ? (
            <p role="alert" className="text-[14px] text-[var(--color-danger)]">
              {formError}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="np-btn-outline min-h-11 px-4 py-2 text-[14px] font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="np-btn-outline min-h-11 border-[var(--ink)] bg-[var(--ink)] px-5 py-2 text-[14px] font-semibold text-[var(--ground)]"
            >
              Save to Wall
            </button>
          </div>
        </form>
      </Dialog>
    </section>
  );
}
