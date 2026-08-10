import type { CSSProperties, ReactNode } from "react";
import {
  TYPE_ROLE_LABELS,
  TYPE_SPECIMEN_COPY,
  typeStyleFor,
  type TypeRoleId,
  type TypographyPairing,
} from "@/features/variants/data/typographyPairings";
import { cn } from "@/lib/cn";

/**
 * One typography pairing shown through all six roles it defines — heading,
 * subheading, paragraph, label, button and small text — so a card can be judged
 * on how the roles relate to each other, not on a single sample line.
 *
 * Colours are passed in rather than baked: on the variant card the specimen
 * uses neutral chrome so the decision is about type alone, while a caller with
 * a palette to hand can dress it in the selected colours instead.
 */
export interface SpecimenColors {
  heading: string;
  body: string;
  muted: string;
  border: string;
  buttonBackground: string;
  buttonText: string;
}

const NEUTRAL_COLORS: SpecimenColors = {
  heading: "#0f172a",
  body: "#334155",
  muted: "#64748b",
  border: "#e2e8f0",
  buttonBackground: "#0f172a",
  buttonText: "#ffffff",
};

interface TypeSpecimenProps {
  pairing: TypographyPairing;
  colors?: SpecimenColors;
  /** Shrinks every role uniformly; the card grid needs less than full size. */
  scale?: number;
  /** Names each role beside its sample. Off when the specimen is used as UI. */
  annotated?: boolean;
  className?: string;
}

export function TypeSpecimen({
  pairing,
  colors = NEUTRAL_COLORS,
  scale = 1,
  annotated = true,
  className,
}: TypeSpecimenProps) {
  const marker = (role: TypeRoleId) =>
    annotated ? (
      <span
        className="block font-sans text-[9px] tracking-[0.12em] uppercase"
        style={{ color: colors.muted, opacity: 0.75 }}
      >
        {TYPE_ROLE_LABELS[role]}
      </span>
    ) : null;

  const sample = (role: TypeRoleId, style: CSSProperties, content: ReactNode) => (
    <div>
      {marker(role)}
      <div className={annotated ? "mt-0.5" : undefined} style={style}>
        {content}
      </div>
    </div>
  );

  return (
    <div className={cn("w-full space-y-2.5 text-left", className)}>
      {sample(
        "heading",
        { ...typeStyleFor(pairing, "heading", scale), color: colors.heading },
        TYPE_SPECIMEN_COPY.heading,
      )}

      {sample(
        "subheading",
        { ...typeStyleFor(pairing, "subheading", scale), color: colors.body },
        TYPE_SPECIMEN_COPY.subheading,
      )}

      {sample(
        "paragraph",
        { ...typeStyleFor(pairing, "paragraph", scale), color: colors.body },
        TYPE_SPECIMEN_COPY.paragraph,
      )}

      {sample(
        "label",
        { ...typeStyleFor(pairing, "label", scale), color: colors.muted },
        TYPE_SPECIMEN_COPY.label,
      )}

      <div
        className="flex flex-wrap items-end gap-x-4 gap-y-2 border-t pt-2.5"
        style={{ borderColor: colors.border }}
      >
        {sample(
          "button",
          {},
          <span
            className="inline-flex items-center rounded-lg px-3 py-2"
            style={{
              ...typeStyleFor(pairing, "button", scale),
              backgroundColor: colors.buttonBackground,
              color: colors.buttonText,
            }}
          >
            {TYPE_SPECIMEN_COPY.button}
          </span>,
        )}

        {sample(
          "small",
          { ...typeStyleFor(pairing, "small", scale), color: colors.muted },
          TYPE_SPECIMEN_COPY.small,
        )}
      </div>
    </div>
  );
}
