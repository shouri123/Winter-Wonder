import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "max-w-2xl space-y-2" : "max-w-2xl space-y-2"}>
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
            {eyebrow}
          </p>
        ) : null}
        <h2
          className="font-display text-[var(--color-green)]"
          style={{ fontSize: "var(--type-section)" }}
        >
          {title}
        </h2>
        {description ? (
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
