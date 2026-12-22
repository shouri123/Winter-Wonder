"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import { Edit2, Gift, Plus, Search, Trash2 } from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { EmptyState } from "@/components/christmas/EmptyState";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/ToastProvider";
import { useStoredState } from "@/lib/useStoredState";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import {
  SAMPLE_INITIAL_WISHES,
  WISH_CATEGORIES,
  type WishCategory,
  type WishItem,
} from "@/data/wonderland";

const isWishArray = (v: unknown): v is WishItem[] =>
  Array.isArray(v) &&
  v.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as WishItem).id === "string" &&
      typeof (item as WishItem).title === "string" &&
      typeof (item as WishItem).category === "string"
  );

const WISH_CATEGORY_ICONS: Partial<Record<WishCategory, string>> = {
  toys: "/assets/wish-list/cat-toys.webp",
  books: "/assets/wish-list/cat-books.webp",
  clothes: "/assets/wish-list/cat-clothes.webp",
  electronics: "/assets/wish-list/cat-electronics.webp",
};

export function WishListManager() {
  const titleId = useId();
  const noteId = useId();
  const categoryId = useId();

  const [wishes, setWishes] = useStoredState<WishItem[]>(
    "ww:wishlist",
    SAMPLE_INITIAL_WISHES,
    isWishArray
  );
  const [filter, setFilter] = useState<WishCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState<WishCategory>("toys");
  const [formError, setFormError] = useState<string | null>(null);
  const [giftPulse, setGiftPulse] = useState(false);
  const { showToast } = useToast();
  const { completeActivity } = useWonderlandProgress();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filtered = wishes.filter((w) => {
    const matchesCat = filter === "all" || w.category === filter;
    const matchesQuery =
      !normalizedQuery ||
      w.title.toLowerCase().includes(normalizedQuery) ||
      (w.note?.toLowerCase().includes(normalizedQuery) ?? false);
    return matchesCat && matchesQuery;
  });

  const openAddDialog = () => {
    setEditingId(null);
    setTitle("");
    setNote("");
    setCategory("toys");
    setFormError(null);
    setDialogOpen(true);
  };

  const openEditDialog = (item: WishItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setNote(item.note ?? "");
    setCategory(item.category);
    setFormError(null);
    setDialogOpen(true);
  };

  const handleSaveWish = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim().slice(0, 70);
    const cleanNote = note.trim().slice(0, 140);

    if (!cleanTitle) {
      setFormError("Please enter a wish item name.");
      return;
    }

    if (editingId) {
      setWishes((prev) =>
        prev.map((w) =>
          w.id === editingId
            ? { ...w, title: cleanTitle, note: cleanNote, category }
            : w
        )
      );
      showToast({
        title: "Wish updated",
        message: `"${cleanTitle}" saved on this device.`,
        tone: "success",
      });
    } else {
      const created: WishItem = {
        id: `wish-${Date.now()}`,
        title: cleanTitle,
        note: cleanNote || undefined,
        category,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setWishes((prev) => [created, ...prev]);
      completeActivity("add-wish-item", 15);
      setGiftPulse(true);
      window.setTimeout(() => setGiftPulse(false), 900);
      showToast({
        title: "Added to Wish List",
        message: "Saved privately in your browser storage.",
        tone: "success",
      });
    }

    setDialogOpen(false);
  };

  const handleDelete = (item: WishItem) => {
    const previous = wishes;
    setWishes((prev) => prev.filter((w) => w.id !== item.id));
    showToast({
      title: `Removed "${item.title}"`,
      message: `${previous.length - 1} items remain saved on this device.`,
      tone: "info",
    });
  };

  const categoryLabel = (cat: WishCategory) =>
    WISH_CATEGORIES.find((c) => c.id === cat)?.label ?? cat;

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="Your Wishes, Device-Saved"
        title="Your Christmas"
        accentWord="Wish List"
        description="Add toys, books, clothes, or keepsakes to your personal holiday list. Edit notes anytime—everything stays saved privately on this device."
        imageSrc="/assets/wish-list/santa-wishes-book.webp"
        imageAlt="Cheerful Santa Claus reading a green Wishes book beside a glowing bookshelf and Christmas tree"
        imageAspectClass="aspect-[4/3]"
        imageClassName="object-contain bg-[var(--color-surface-warm)] p-2 drop-shadow-[0_12px_20px_rgba(41,39,33,0.12)]"
        actions={
          <>
            <button
              type="button"
              onClick={openAddDialog}
              className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add a Wish
            </button>
            <a
              href="#my-wishlist"
              className="btn-wonder-secondary inline-flex min-h-12 items-center px-5 py-3 text-sm font-semibold"
            >
              View My List ({wishes.length})
            </a>
          </>
        }
      />

      <section id="my-wishlist" className="py-14 md:py-20">
        <div className="atlas-container space-y-8">
          {/* Animated Gift Box Status Strip */}
          <div className="flex flex-col justify-between gap-4 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] bg-[var(--color-red)] text-white transition-transform duration-300 ${
                  giftPulse ? "scale-110 -rotate-3" : ""
                }`}
                aria-hidden="true"
              >
                <Gift className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-2xl text-[var(--color-green)]">
                  Saved on This Device ({wishes.length} items)
                </p>
                <p className="text-xs text-[var(--color-muted)]">
                  Stored locally in your browser; not synced online or sent to an
                  external server.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openAddDialog}
              className="btn-wonder-primary inline-flex min-h-11 shrink-0 items-center gap-2 px-5 text-sm font-semibold"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add a Wish
            </button>
          </div>

          {/* Category Filter Tabs & Search */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter wishes by category"
              className="flex flex-wrap gap-2"
            >
              {WISH_CATEGORIES.map((cat) => {
                const active = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat.id)}
                    className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "border-[var(--color-red)] bg-[var(--color-red)] text-white"
                        : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
                aria-hidden="true"
              />
              <label htmlFor="wish-search-input" className="sr-only">
                Search wishes
              </label>
              <input
                id="wish-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wishes..."
                className="min-h-11 w-full rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-green)] focus:outline-none"
              />
            </div>
          </div>

          {/* List or Empty State */}
          <RevealOnScroll>
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Gift className="h-6 w-6" aria-hidden="true" />}
              title={
                wishes.length === 0
                  ? "Your wish list is ready for its first wish"
                  : normalizedQuery
                  ? `No wishes match "${searchQuery.trim()}"`
                  : `No wishes under ${categoryLabel(filter as WishCategory)} yet`
              }
              description="Add a gift idea, book title, or winter coat so it stays neatly organised right here on your device."
              action={
                <button
                  type="button"
                  onClick={openAddDialog}
                  className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add Your First Wish
                </button>
              }
            />
          ) : (
            <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
              {filtered.map((item) => {
                const iconSrc = WISH_CATEGORY_ICONS[item.category];
                return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    {iconSrc ? (
                      <span className="relative inline-flex h-12 w-12 shrink-0 overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-1">
                        <Image
                          src={iconSrc}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-contain p-1"
                        />
                      </span>
                    ) : (
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] bg-[var(--color-red-soft)] text-[var(--color-red)]">
                        <Gift className="h-5 w-5" aria-hidden="true" />
                      </span>
                    )}
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-2xl text-[var(--color-green)]">
                          {item.title}
                        </h3>
                        <span className="rounded-full bg-[var(--color-green-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-green)]">
                          {categoryLabel(item.category)}
                        </span>
                      </div>
                      {item.note ? (
                        <p className="text-sm text-[var(--color-muted)]">
                          {item.note}
                        </p>
                      ) : null}
                      <p className="text-xs text-[var(--color-muted)]">
                        Added {item.createdAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => openEditDialog(item)}
                      aria-label={`Edit ${item.title}`}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-[var(--color-border-strong)] px-3.5 text-xs font-semibold text-[var(--color-green)] hover:border-[var(--color-green)] hover:bg-[var(--color-green-soft)]"
                    >
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-danger)] hover:border-[var(--color-danger)] hover:bg-[var(--color-red-soft)]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
                );
              })}
            </div>
          )}
          </RevealOnScroll>
        </div>
      </section>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={editingId ? "Edit Wish Item" : "Add a Christmas Wish"}
        description="Saved privately in your browser on this device."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSaveWish} className="space-y-4">
          <div>
            <label
              htmlFor={titleId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
            >
              Wish Name
            </label>
            <input
              id={titleId}
              type="text"
              maxLength={70}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Wooden toy locomotive"
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
            />
          </div>

          <div>
            <label
              htmlFor={categoryId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
            >
              Category
            </label>
            <select
              id={categoryId}
              value={category}
              onChange={(e) => setCategory(e.target.value as WishCategory)}
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
            >
              {WISH_CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={noteId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
            >
              Optional Note
            </label>
            <textarea
              id={noteId}
              rows={2}
              maxLength={140}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Color, size, or story behind why you love it..."
              className="mt-1.5 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
            />
          </div>

          {formError ? (
            <p role="alert" className="text-xs font-medium text-[var(--color-danger)]">
              {formError}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className="btn-wonder-secondary min-h-11 px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-wonder-primary min-h-11 px-5 py-2 text-sm font-semibold"
            >
              {editingId ? "Save Changes" : "Save Wish"}
            </button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
