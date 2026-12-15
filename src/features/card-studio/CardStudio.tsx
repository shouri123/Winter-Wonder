"use client";

import React, { useId, useState } from "react";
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
      <div className="rounded-[4px] border border-[var(--line)] bg-[var(--ground)] p-5 sm:p-8 lg:col-span-7">
        <div className="mb-5 flex items-center justify-between gap-2 text-[14px]">
          <span className="font-semibold text-[var(--ink)]">
            Live Print Proof, 4:5 Ratio
          </span>
          <span className="tabular-nums text-[var(--muted)]">
            1200 × 1500 px PNG
          </span>
        </div>
        <CardPreview draft={draft} />
      </div>

      {/* Editor Control Rail */}
      <div className="space-y-6 rounded-[4px] border border-[var(--line)] bg-[var(--ground)] p-6 lg:col-span-5">
        <div>
          <p className="text-[14px] font-bold text-[var(--ink)]">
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
                  className={`flex min-h-12 items-center justify-between rounded-[4px] border px-4 py-2.5 text-left transition-colors ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ground)]"
                      : "border-[var(--line)] bg-[var(--ground)] text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  <div>
                    <span className="block text-[14px] font-semibold">{tpl.name}</span>
                    <span className={`block text-[14px] ${active ? "text-[var(--ground)]/80" : "text-[var(--muted)]"}`}>
                      {tpl.subtitle}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 rounded-[4px] border border-[var(--line)]"
                    style={{ backgroundColor: tpl.bgHex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[14px] font-bold text-[var(--ink)]">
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
                  className={`min-h-11 rounded-[4px] border px-3 py-2 text-left text-[14px] transition-colors ${
                    active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--ground)]"
                      : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span className="block font-semibold">
                    {layout.name}
                  </span>
                  <span className="mt-0.5 block opacity-85">
                    {layout.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[14px] font-bold text-[var(--ink)]">
            3. Personalize Text
          </p>

          <div>
            <div className="flex justify-between text-[14px]">
              <label htmlFor={recipientId} className="font-semibold text-[var(--ink)]">
                Recipient
              </label>
              <span className="tabular-nums text-[var(--muted)]">
                {draft.recipient.length}/{CARD_MAX_LENGTHS.recipient}
              </span>
            </div>
            <input
              id={recipientId}
              type="text"
              maxLength={CARD_MAX_LENGTHS.recipient}
              value={draft.recipient}
              onChange={(e) => updateDraft({ recipient: e.target.value })}
              className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3 py-2 text-[17px] text-[var(--ink)]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[14px]">
              <label htmlFor={messageId} className="font-semibold text-[var(--ink)]">
                Message
              </label>
              <span className="tabular-nums text-[var(--muted)]">
                {draft.message.length}/{CARD_MAX_LENGTHS.message}
              </span>
            </div>
            <textarea
              id={messageId}
              rows={4}
              maxLength={CARD_MAX_LENGTHS.message}
              value={draft.message}
              onChange={(e) => updateDraft({ message: e.target.value })}
              className="mt-1.5 w-full rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3 py-2 text-[17px] text-[var(--ink)]"
            />
          </div>

          <div>
            <div className="flex justify-between text-[14px]">
              <label htmlFor={signatureId} className="font-semibold text-[var(--ink)]">
                Signature
              </label>
              <span className="tabular-nums text-[var(--muted)]">
                {draft.signature.length}/{CARD_MAX_LENGTHS.signature}
              </span>
            </div>
            <input
              id={signatureId}
              type="text"
              maxLength={CARD_MAX_LENGTHS.signature}
              value={draft.signature}
              onChange={(e) => updateDraft({ signature: e.target.value })}
              className="mt-1.5 min-h-11 w-full rounded-[4px] border border-[var(--line)] bg-[var(--ground)] px-3 py-2 text-[17px] text-[var(--ink)]"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 border-t border-[var(--line)] pt-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleDownload}
              disabled={exporting}
              className="np-btn-outline inline-flex min-h-12 flex-1 items-center justify-center border-[var(--ink)] bg-[var(--ink)] px-5 py-3 text-[14px] font-semibold text-[var(--ground)] disabled:opacity-60"
            >
              {exporting ? "Rendering PNG..." : "Download PNG"}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="np-btn-outline inline-flex min-h-12 items-center justify-center px-4 py-3 text-[14px] font-semibold"
            >
              Share text
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <p className="text-[14px] text-[var(--muted)]">
              Saved as a local draft. Downloads directly to your device; no email is sent.
            </p>
            <button
              type="button"
              onClick={resetDraft}
              className="np-btn-outline inline-flex min-h-11 shrink-0 items-center px-3 text-[14px] font-semibold"
            >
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
