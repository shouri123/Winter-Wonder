import React from "react";
import {
  getCardTemplate,
  type CardDraft,
} from "@/features/card-studio/cardTemplates";

interface CardPreviewProps {
  draft: CardDraft;
}

export function CardPreview({ draft }: CardPreviewProps) {
  const template = getCardTemplate(draft.templateId);
  const isEditorial = draft.layoutId === "editorial";

  return (
    <div
      role="region"
      aria-label="Card preview"
      data-template={template.id}
      data-layout={draft.layoutId}
      className="mx-auto aspect-[4/5] w-full max-w-[460px] rounded-[4px] border border-[var(--line)] p-5 sm:p-7"
      style={{
        backgroundColor: template.bgHex,
        color: template.textHex,
      }}
    >
      <div
        className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8"
        style={{
          backgroundColor: template.panelHex,
          border: `1px solid ${template.borderHex}`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2"
          style={{ border: `1px solid ${template.borderHex}` }}
        />

        {isEditorial ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-5 top-10 w-0.5"
            style={{ backgroundColor: template.accentHex }}
          />
        ) : null}

        <div
          className={`relative z-10 flex flex-col ${
            isEditorial ? "items-start pl-4 text-left" : "items-center text-center"
          }`}
        >
          <p
            className="mt-2 text-[14px]"
            style={{ color: template.mutedHex }}
          >
            Winter Wonder 2026, 68.42° N
          </p>

          <h2
            className="mt-6 break-words font-display text-4xl font-extrabold leading-[0.95] sm:text-5xl"
            style={{ color: template.accentHex }}
          >
            {draft.recipient.trim() || "Dear Friend,"}
          </h2>

          <div
            aria-hidden="true"
            className="my-4 h-px w-20"
            style={{ backgroundColor: template.borderHex }}
          />

          <p className="whitespace-pre-line break-words text-[17px] leading-[1.55]">
            {draft.message.trim() ||
              "Wishing you quiet snowfall and warm hearthlight this winter."}
          </p>
        </div>

        <div
          className={`relative z-10 ${
            isEditorial ? "pl-4 text-left" : "text-center"
          }`}
        >
          <p
            className="break-words font-display text-3xl font-extrabold"
            style={{ color: template.accentHex }}
          >
            {draft.signature.trim() || "Warmly, Winter Wonder"}
          </p>
          <p
            className="mt-2 text-[14px]"
            style={{ color: template.mutedHex }}
          >
            The Winter Atlas, Print Edition
          </p>
        </div>
      </div>
    </div>
  );
}
