"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Edit2, Gift, Plus, Search, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/christmas/EmptyState";
import {
  AnimatedAsset,
  FloatingIllustration,
  GentleSway,
  RevealOnScroll,
} from "@/components/christmas/MotionPrimitives";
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

const EMPTY_WISHES: WishItem[] = [];

export function WishListManager() {
  const titleId = useId();
  const noteId = useId();
  const categoryId = useId();

  const [wishes, setWishes] = useStoredState<WishItem[]>(
    "ww:wishlist",
    EMPTY_WISHES,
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
      {/* Open Borderless Hero overlapping top-right of the unified Wish List card */}
      <section className="relative overflow-hidden bg-[var(--color-page)] pt-8 md:pt-12">
        <div className="atlas-container">
          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
            <div className="space-y-4 pb-6 lg:col-span-5 lg:pb-14">
              <h1
                className="font-hero-display font-bold leading-[1.03] tracking-[-0.025em] text-[var(--color-green-deep)]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.35rem)" }}
              >
                Your Christmas <br />
                <span className="text-[var(--color-red)]">Wish List</span>
              </h1>
              <p className="max-w-md text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
                Add your wishes and dreams to your list—saved privately on this
                device so Santa&apos;s ledger stays organised all season.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={openAddDialog}
                  className="btn-wonder-primary inline-flex min-h-12 cursor-pointer items-center gap-2 px-6 py-3 text-sm font-semibold"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add a Wish</span>
                </button>
                <a
                  href="#my-wishlist"
                  className="btn-wonder-secondary inline-flex min-h-12 items-center px-5 py-3 text-sm font-semibold"
                >
                  View My List ({wishes.length})
                </a>
              </div>
            </div>

            <AnimatedAsset
              immediate
              y={18}
              scale={0.95}
              duration={0.9}
              className="relative h-64 w-full sm:h-80 lg:col-span-7 lg:-mb-8 lg:h-[400px]"
            >
              <GentleSway
                degrees={1.1}
                duration={5.2}
                origin="60% 85%"
                className="relative h-full w-full"
              >
                <Image
                  src="/assets/wish-list/santa-wishes-book.webp"
                  alt="Cheerful Santa Claus reading a green Wishes book beside a glowing bookshelf and Christmas tree"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-contain object-right-bottom"
                />
              </GentleSway>
            </AnimatedAsset>
          </div>
        </div>
      </section>

      <section id="my-wishlist" className="relative z-20 pb-16 md:pb-20">
        <div className="atlas-container space-y-8">
          {/* Unified White Wish List Card matching mockup */}
          <div className="overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
            <div className="flex flex-col gap-4 border-b border-[var(--color-border)] px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filter wishes by category"
                className="flex flex-wrap gap-1 sm:gap-2"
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
                      className={`min-h-11 cursor-pointer border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? "border-[var(--color-green-deep)] text-[var(--color-green-deep)]"
                          : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-red)]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:max-w-[240px]">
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
                  className="min-h-11 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)]/60 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-green)] focus:outline-none"
                />
              </div>
            </div>

            <div className="p-4 sm:p-6">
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
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={openAddDialog}
                          className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          Add Your First Wish
                        </button>
                        {wishes.length === 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setWishes(SAMPLE_INITIAL_WISHES);
                              showToast({
                                title: "Example wishes loaded",
                                message: "Edit or remove any example item whenever you like.",
                                tone: "info",
                              });
                            }}
                            className="btn-wonder-secondary inline-flex min-h-11 items-center px-5 text-sm font-semibold"
                          >
                            Load Example Wishes
                          </button>
                        ) : null}
                      </div>
                    }
                  />
                ) : (
                  <div className="divide-y divide-[var(--color-border)]">
                    {filtered.map((item) => {
                      const iconSrc = WISH_CATEGORY_ICONS[item.category];
                      return (
                        <article
                          key={item.id}
                          className={`group grid grid-cols-1 items-center gap-4 py-4 sm:grid-cols-12 ${
                            giftPulse && item.id === wishes[0]?.id
                              ? "rounded-[var(--radius-input)] bg-[var(--color-surface-warm)] px-3"
                              : ""
                          }`}
                        >
                          <div className="flex items-center gap-4 sm:col-span-4">
                            {iconSrc ? (
                              <span className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                                <Image
                                  src={iconSrc}
                                  alt=""
                                  fill
                                  sizes="48px"
                                  className="object-contain"
                                />
                              </span>
                            ) : (
                              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-input)] bg-[var(--color-red-soft)] text-[var(--color-red)]">
                                <Gift className="h-5 w-5" aria-hidden="true" />
                              </span>
                            )}
                            <h3 className="font-display text-2xl text-[var(--color-green-deep)]">
                              {item.title}
                            </h3>
                          </div>

                          <p className="text-sm text-[var(--color-muted)] sm:col-span-4">
                            {item.note || "Personal holiday wish"}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 text-xs sm:col-span-2">
                            <span className="rounded-full bg-[var(--color-green-soft)] px-2.5 py-0.5 font-semibold text-[var(--color-green)]">
                              {categoryLabel(item.category)}
                            </span>
                            <span className="text-[var(--color-muted)]">
                              {item.createdAt}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 sm:col-span-2 sm:justify-end">
                            <button
                              type="button"
                              onClick={() => openEditDialog(item)}
                              aria-label={`Edit ${item.title}`}
                              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--color-border-strong)] px-3 text-xs font-semibold text-[var(--color-green)] hover:border-[var(--color-green)] hover:bg-[var(--color-green-soft)]"
                            >
                              <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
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
          </div>

          {/* Bottom Inspiration Callout matching Wish List mockup */}
          <div className="flex flex-col items-center justify-between gap-5 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-6 py-5 shadow-xs sm:flex-row">
            <div className="flex items-center gap-4">
              <FloatingIllustration
                distance={4}
                duration={3.8}
                rotate={-2.5}
                className="relative h-14 w-14 shrink-0"
              >
                <Image
                  src="/assets/decorations/gd-gift-left.webp"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </FloatingIllustration>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--color-red)]">
                  Not sure what to wish for?
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  Explore seasonal stories, crafts, and traditions across
                  Santa&apos;s Village.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/village"
                className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 whitespace-nowrap px-6 py-2.5 text-sm font-semibold"
              >
                <span>Explore Ideas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <FloatingIllustration
                distance={4}
                duration={4.1}
                delay={0.3}
                rotate={2.5}
                className="relative hidden h-14 w-14 shrink-0 sm:block"
              >
                <Image
                  src="/assets/decorations/gift-right.webp"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </FloatingIllustration>
            </div>
          </div>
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
