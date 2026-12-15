"use client";

import React, { useId, useState } from "react";
import { Download, RotateCcw, Share2 } from "lucide-react";
import {
  CARD_LAYOUTS,
  CARD_TEMPLATES,
  DEFAULT_CARD_DRAFT,
  getCardTemplate,
  type CardDraft,
  type CardLayoutId,
  type CardTemplateId,
} from "@/features/card-studio/cardTemplates";
import {
  CARD_MAX_LENGTHS,
  exportCardPng,
  sanitizeCardDraft,
} from "@/features/card-studio/cardRenderer";
import { CardPreview } from "@/features/card-studio/CardPreview";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";

const isCardDraft = (v: unknown): v is CardDraft => {
  if (typeof v !== "object" || v === null) return false;
  const obj = v as Partial<CardDraft>;
  return (
    typeof obj.recipient === "string" &&
    typeof obj.message === "string" &&
    typeof obj.signature === "string" &&
    (obj.templateId === "northlight-pine" ||
      obj.templateId === "hearthlight-paper" ||
      obj.templateId === "berry-solstice") &&
    (obj.layoutId === "classic" || obj.layoutId === "editorial")
  );
};

export function CardStudio() {
  const recipientId = useId();
  const messageId = useId();
  const signatureId = useId();

  const [storedDraft, setStoredDraft, resetStoredDraft] =
    useStoredState<CardDraft>("ww:card-draft", DEFAULT_CARD_DRAFT, isCardDraft);
  const draft = sanitizeCardDraft(storedDraft);

  const [exporting, setExporting] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [shareFallbackText, setShareFallbackText] = useState<string | null>(null);
  const { showToast } = useToast();

  const updateDraft = (patch: Partial<CardDraft>) => {
    setStoredDraft((prev) => sanitizeCardDraft({ ...prev, ...patch }));
  };

  const resetDraft = () => {
    resetStoredDraft();
    setStatusNote("Draft reset to default template.");
    setShareFallbackText(null);
  };

  const handleDownload = async () => {
    setExporting(true);
    setStatusNote(null);
    try {
      const template = getCardTemplate(draft.templateId);
      const blob = await exportCardPng(draft, template, draft.layoutId);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `winter-wonder-2026-${template.id}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      const confirmation = "Card downloaded to your device.";
      setStatusNote(confirmation);
      showToast({
        title: confirmation,
        message: "Saved locally as a 1200×1500 PNG keepsake.",
        tone: "success",
      });
    } catch {
      setStatusNote("Could not export PNG on this browser.");
      showToast({
        title: "Export failed",
        message: "Please try again or share the text greeting below.",
        tone: "error",
      });
    } finally {
      setExporting(false);
    }
  };

  const handleShare = async () => {
    const text = `${draft.recipient}\n\n${draft.message}\n\n${draft.signature}\n— Winter Wonder 2026`;
    setShareFallbackText(null);

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Winter Wonder 2026 — Keepsake Card",
          text,
        });
        setStatusNote("Greeting shared via your device share sheet.");
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setStatusNote("Greeting copied to clipboard.");
      showToast({
        title: "Greeting copied",
        message: "Paste into your message or download the PNG card.",
        tone: "success",
      });
    } catch {
      setShareFallbackText(text);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Live Preview Stage */}
      <div className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--ww-night-raised)] p-5 sm:p-8 lg:col-span-7">
        <div className="mb-5 flex items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier)]">
            Live Print Proof · 4:5 Ratio
          </span>
          <span className="font-mono text-xs text-[var(--ww-muted-light)]">
            1200 × 1500 px PNG
          </span>
        </div>
        <CardPreview draft={draft} />
      </div>

      {/* Editor Control Rail */}
      <div className="space-y-6 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--ww-night-raised)] p-6 lg:col-span-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier)]">
            1. Paper &amp; Palette
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5">
            {CARD_TEMPLATES.map((tpl) => {
              const active = draft.templateId === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    updateDraft({ templateId: tpl.id as CardTemplateId })
                  }
                  className={`flex min-h-12 items-center justify-between rounded-[var(--radius-card)] border px-4 py-2.5 text-left transition-colors ${
                    active
                      ? "border-[var(--ww-hearth)] bg-[var(--ww-pine)] text-[var(--ww-snow)]"
                      : "border-[var(--color-border)] bg-[var(--ww-night)]/50 text-[var(--ww-frost)] hover:border-white/30"
                  }`}
                >
                  <div>
                    <span className="block text-sm font-medium">{tpl.name}</span>
                    <span className="block text-xs text-[var(--ww-muted-light)]">
                      {tpl.subtitle}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-full border border-white/25"
                    style={{ backgroundColor: tpl.bgHex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier)]">
            2. Layout Variant
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {CARD_LAYOUTS.map((layout) => {
              const active = draft.layoutId === layout.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    updateDraft({ layoutId: layout.id as CardLayoutId })
                  }
                  className={`min-h-11 rounded-[var(--radius-tight)] border px-3 py-2 text-left text-xs transition-colors ${
                    active
                      ? "border-[var(--ww-hearth)] bg-[var(--ww-pine)] text-[var(--ww-snow)]"
                      : "border-[var(--color-border)] text-[var(--ww-muted-light)] hover:border-white/30"
                  }`}
                >
                  <span className="block font-medium text-[var(--ww-snow)]">
                    {layout.name}
                  </span>
                  <span className="mt-0.5 block opacity-80">
                    {layout.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ww-glacier)]">
            3. Personalize Text
          </p>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor={recipientId} className="font-medium text-[var(--ww-snow)]">
                Recipient
              </label>
              <span className="font-mono text-[var(--ww-muted-light)]">
                {draft.recipient.length}/{CARD_MAX_LENGTHS.recipient}
              </span>
            </div>
            <input
              id={recipientId}
              type="text"
              maxLength={CARD_MAX_LENGTHS.recipient}
              value={draft.recipient}
              onChange={(e) => updateDraft({ recipient: e.target.value })}
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--ww-night)] px-3 py-2 text-base text-[var(--ww-snow)]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor={messageId} className="font-medium text-[var(--ww-snow)]">
                Message
              </label>
              <span className="font-mono text-[var(--ww-muted-light)]">
                {draft.message.length}/{CARD_MAX_LENGTHS.message}
              </span>
            </div>
            <textarea
              id={messageId}
              rows={4}
              maxLength={CARD_MAX_LENGTHS.message}
              value={draft.message}
              onChange={(e) => updateDraft({ message: e.target.value })}
              className="mt-1.5 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--ww-night)] px-3 py-2 text-base text-[var(--ww-snow)]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor={signatureId} className="font-medium text-[var(--ww-snow)]">
                Signature
              </label>
              <span className="font-mono text-[var(--ww-muted-light)]">
                {draft.signature.length}/{CARD_MAX_LENGTHS.signature}
              </span>
            </div>
            <input
              id={signatureId}
              type="text"
              maxLength={CARD_MAX_LENGTHS.signature}
              value={draft.signature}
              onChange={(e) => updateDraft({ signature: e.target.value })}
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--ww-night)] px-3 py-2 text-base text-[var(--ww-snow)]"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 border-t border-[var(--color-border)] pt-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleDownload}
              disabled={exporting}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-tight)] bg-[var(--ww-hearth)] px-5 py-3 text-sm font-medium text-[var(--ww-ink)] transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {exporting ? "Rendering PNG..." : "Download PNG"}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-tight)] border border-[var(--color-border)] px-4 py-3 text-sm font-medium text-[var(--ww-snow)] hover:bg-white/10"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share text
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-[var(--ww-muted-light)]">
              Saved as a local draft. Downloads directly to your device; no email is sent.
            </p>
            <button
              type="button"
              onClick={resetDraft}
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-xs font-medium text-[var(--ww-glacier)] hover:text-[var(--ww-snow)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          {statusNote ? (
            <p role="status" className="text-xs font-medium text-[var(--ww-hearth)]">
              {statusNote}
            </p>
          ) : null}

          {shareFallbackText ? (
            <div className="rounded-[var(--radius-tight)] border border-[var(--color-border)] bg-[var(--ww-night)] p-3 text-xs text-[var(--ww-frost)]">
              <p className="mb-1 font-medium text-[var(--ww-hearth)]">
                Copy your greeting manually:
              </p>
              <pre className="whitespace-pre-wrap font-body">{shareFallbackText}</pre>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
