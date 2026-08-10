import type { CSSProperties } from "react";

/**
 * The typography pairing catalogue.
 *
 * Pure data plus one style-derivation helper. Every pairing describes the same
 * six roles, so the specimen card and the live preview can render any pairing
 * without knowing which one it is.
 *
 * Font stacks are deliberately self-contained — no web font is fetched, so the
 * app stays fully offline. Each stack's fallbacks are chosen to preserve the
 * pairing's character (serif stays serif, condensed stays condensed) on a
 * machine where the first family is not installed.
 */

/** Component id this catalogue is stored under in `componentSelections`. */
export const TYPOGRAPHY_COMPONENT_ID = "typography-pairing";

/** The six roles every typography card has to demonstrate. Order is display order. */
export const TYPE_ROLE_IDS = [
  "heading",
  "subheading",
  "paragraph",
  "label",
  "button",
  "small",
] as const;

export type TypeRoleId = (typeof TYPE_ROLE_IDS)[number];

export const TYPE_ROLE_LABELS: Record<TypeRoleId, string> = {
  heading: "Heading",
  subheading: "Subheading",
  paragraph: "Paragraph",
  label: "Label",
  button: "Button",
  small: "Small text",
};

/** Specimen copy, kept beside the roles so no component hard-codes sample text. */
export const TYPE_SPECIMEN_COPY: Record<TypeRoleId, string> = {
  heading: "Quarterly performance",
  subheading: "Revenue and retention at a glance",
  paragraph:
    "Every metric on this page is recalculated hourly. Figures shown for the current period are provisional until the close of the quarter.",
  label: "Account status",
  button: "View full report",
  small: "Last synced 4 minutes ago",
};

export interface TypeRoleStyle {
  /** Which of the pairing's two stacks this role uses. */
  font: "heading" | "body";
  /** In rem, before any preview scaling. */
  size: number;
  weight: number;
  lineHeight: number;
  letterSpacing: string;
  transform: "none" | "uppercase";
}

export interface TypographyPairing {
  /** Stored in the configuration as a variant id — never rename. */
  id: string;
  name: string;
  description: string;
  tags: string[];
  /** Human-readable stack names, shown on the card. */
  headingFamily: string;
  bodyFamily: string;
  /** The CSS stacks themselves. */
  headingStack: string;
  bodyStack: string;
  roles: Record<TypeRoleId, TypeRoleStyle>;
}

function style(
  font: TypeRoleStyle["font"],
  size: number,
  weight: number,
  lineHeight: number,
  letterSpacing = "0em",
  transform: TypeRoleStyle["transform"] = "none",
): TypeRoleStyle {
  return { font, size, weight, lineHeight, letterSpacing, transform };
}

const SANS = "'Inter', ui-sans-serif, system-ui, 'Segoe UI', sans-serif";

export const TYPOGRAPHY_PAIRINGS: TypographyPairing[] = [
  {
    id: "neutral-sans",
    name: "Neutral Sans",
    description:
      "One neutral grotesque for everything, tightened at display sizes. The safe, invisible default.",
    tags: ["safe default", "product", "neutral"],
    headingFamily: "Inter",
    bodyFamily: "Inter",
    headingStack: SANS,
    bodyStack: SANS,
    roles: {
      heading: style("heading", 1.75, 700, 1.2, "-0.02em"),
      subheading: style("heading", 1.0625, 600, 1.4, "-0.01em"),
      paragraph: style("body", 0.9375, 400, 1.65),
      label: style("body", 0.6875, 600, 1.4, "0.08em", "uppercase"),
      button: style("body", 0.875, 600, 1, "0em"),
      small: style("body", 0.75, 400, 1.5),
    },
  },
  {
    id: "editorial-serif-display",
    name: "Editorial Serif Display",
    description:
      "High-contrast serif headlines over a plain sans body. Magazine-like: strong titles, quiet text.",
    tags: ["editorial", "premium", "marketing"],
    headingFamily: "Playfair Display",
    bodyFamily: "Inter",
    headingStack:
      "'Playfair Display', 'Georgia', 'Times New Roman', serif",
    bodyStack: SANS,
    roles: {
      heading: style("heading", 2.125, 700, 1.15, "-0.015em"),
      subheading: style("heading", 1.1875, 500, 1.35),
      paragraph: style("body", 0.9375, 400, 1.7),
      label: style("body", 0.6875, 600, 1.4, "0.1em", "uppercase"),
      button: style("body", 0.875, 600, 1),
      small: style("body", 0.75, 400, 1.5),
    },
  },
  {
    id: "classic-serif",
    name: "Classic Serif",
    description:
      "Serif throughout with generous leading. Best for long-form reading and document-heavy products.",
    tags: ["long-form", "traditional", "readable"],
    headingFamily: "Lora",
    bodyFamily: "Georgia",
    headingStack: "'Lora', 'Georgia', 'Times New Roman', serif",
    bodyStack: "'Georgia', 'Iowan Old Style', 'Times New Roman', serif",
    roles: {
      heading: style("heading", 1.875, 600, 1.25, "-0.01em"),
      subheading: style("heading", 1.125, 600, 1.4),
      paragraph: style("body", 1, 400, 1.75),
      label: style("body", 0.75, 700, 1.4, "0.06em", "uppercase"),
      button: style("body", 0.875, 700, 1),
      small: style("body", 0.8125, 400, 1.55),
    },
  },
  {
    id: "grotesk-serif-body",
    name: "Grotesk Head, Serif Body",
    description:
      "Tight sans headings paired with a serif body. Modern chrome, warm reading surface.",
    tags: ["contrast pairing", "content", "warm"],
    headingFamily: "Inter Tight",
    bodyFamily: "Palatino",
    headingStack: "'Inter Tight', 'Inter', ui-sans-serif, sans-serif",
    bodyStack: "'Palatino Linotype', 'Book Antiqua', 'Georgia', serif",
    roles: {
      heading: style("heading", 1.8125, 700, 1.15, "-0.03em"),
      subheading: style("heading", 1.0625, 600, 1.35, "-0.015em"),
      paragraph: style("body", 0.9375, 400, 1.7),
      label: style("heading", 0.6875, 600, 1.4, "0.09em", "uppercase"),
      button: style("heading", 0.875, 600, 1, "-0.01em"),
      small: style("body", 0.8125, 400, 1.5),
    },
  },
  {
    id: "technical-mono",
    name: "Technical Mono",
    description:
      "Monospaced headings and labels over a sans body. Signals a developer or data tool immediately.",
    tags: ["developer", "data", "technical"],
    headingFamily: "IBM Plex Mono",
    bodyFamily: "Inter",
    headingStack:
      "'IBM Plex Mono', ui-monospace, 'Cascadia Mono', 'Consolas', monospace",
    bodyStack: SANS,
    roles: {
      heading: style("heading", 1.5, 600, 1.25, "-0.02em"),
      subheading: style("heading", 1, 500, 1.4),
      paragraph: style("body", 0.9375, 400, 1.65),
      label: style("heading", 0.6875, 500, 1.4, "0.06em", "uppercase"),
      button: style("heading", 0.8125, 600, 1, "0.01em"),
      small: style("heading", 0.75, 400, 1.5),
    },
  },
  {
    id: "geometric-friendly",
    name: "Geometric Friendly",
    description:
      "Round geometric sans with open counters. Approachable without tipping into playful.",
    tags: ["friendly", "consumer", "geometric"],
    headingFamily: "Poppins",
    bodyFamily: "Inter",
    headingStack:
      "'Poppins', 'Century Gothic', 'Futura', ui-sans-serif, sans-serif",
    bodyStack: SANS,
    roles: {
      heading: style("heading", 1.75, 600, 1.25, "-0.01em"),
      subheading: style("heading", 1.0625, 500, 1.45),
      paragraph: style("body", 0.9375, 400, 1.7),
      label: style("heading", 0.6875, 500, 1.4, "0.07em", "uppercase"),
      button: style("heading", 0.875, 500, 1, "0.01em"),
      small: style("body", 0.75, 400, 1.55),
    },
  },
  {
    id: "condensed-impact",
    name: "Condensed Impact",
    description:
      "Narrow uppercase headlines with a regular-width body. Space-efficient and loud where it counts.",
    tags: ["bold", "compact headings", "campaign"],
    headingFamily: "Oswald",
    bodyFamily: "Inter",
    headingStack:
      "'Oswald', 'Arial Narrow', 'Roboto Condensed', ui-sans-serif, sans-serif",
    bodyStack: SANS,
    roles: {
      heading: style("heading", 2, 600, 1.1, "0.01em", "uppercase"),
      subheading: style("heading", 1.125, 500, 1.35, "0.02em"),
      paragraph: style("body", 0.9375, 400, 1.65),
      label: style("heading", 0.75, 500, 1.4, "0.12em", "uppercase"),
      button: style("heading", 0.875, 500, 1, "0.06em", "uppercase"),
      small: style("body", 0.75, 400, 1.5),
    },
  },
  {
    id: "rounded-soft",
    name: "Rounded Soft",
    description:
      "Softened terminals and a slightly larger body size. Reads as gentle and low-pressure.",
    tags: ["soft", "onboarding", "wellness"],
    headingFamily: "Nunito",
    bodyFamily: "Nunito Sans",
    headingStack:
      "'Nunito', 'Trebuchet MS', ui-rounded, ui-sans-serif, sans-serif",
    bodyStack: "'Nunito Sans', 'Segoe UI', ui-sans-serif, sans-serif",
    roles: {
      heading: style("heading", 1.75, 700, 1.25),
      subheading: style("heading", 1.125, 600, 1.45),
      paragraph: style("body", 1, 400, 1.7),
      label: style("body", 0.75, 700, 1.4, "0.05em", "uppercase"),
      button: style("heading", 0.9375, 700, 1),
      small: style("body", 0.8125, 400, 1.55),
    },
  },
  {
    id: "startup-grotesk",
    name: "Startup Grotesk",
    description:
      "Quirky grotesque headings with a neutral body. Distinctive without being hard to read.",
    tags: ["distinctive", "startup", "modern"],
    headingFamily: "Space Grotesk",
    bodyFamily: "Inter",
    headingStack:
      "'Space Grotesk', 'Trebuchet MS', ui-sans-serif, sans-serif",
    bodyStack: SANS,
    roles: {
      heading: style("heading", 1.875, 700, 1.15, "-0.025em"),
      subheading: style("heading", 1.0625, 500, 1.4, "-0.01em"),
      paragraph: style("body", 0.9375, 400, 1.65),
      label: style("heading", 0.6875, 500, 1.4, "0.08em", "uppercase"),
      button: style("heading", 0.875, 600, 1, "-0.01em"),
      small: style("body", 0.75, 400, 1.5),
    },
  },
  {
    id: "accessible-large",
    name: "Accessible Large Type",
    description:
      "System stack at a raised base size with wide leading. The most forgiving option for mixed audiences.",
    tags: ["accessible", "large type", "public sector"],
    headingFamily: "System UI",
    bodyFamily: "System UI",
    headingStack:
      "system-ui, -apple-system, 'Segoe UI', 'Roboto', ui-sans-serif, sans-serif",
    bodyStack:
      "system-ui, -apple-system, 'Segoe UI', 'Roboto', ui-sans-serif, sans-serif",
    roles: {
      heading: style("heading", 1.875, 700, 1.3),
      subheading: style("heading", 1.25, 600, 1.45),
      paragraph: style("body", 1.0625, 400, 1.8),
      label: style("body", 0.875, 600, 1.4, "0.03em"),
      button: style("body", 1, 600, 1.2),
      small: style("body", 0.875, 400, 1.6),
    },
  },
];

/** The pairing the live preview falls back to before anything is chosen. */
export const DEFAULT_PAIRING_ID = TYPOGRAPHY_PAIRINGS[0].id;

export function getPairing(pairingId: string | null | undefined): TypographyPairing {
  return (
    TYPOGRAPHY_PAIRINGS.find((pairing) => pairing.id === pairingId) ??
    TYPOGRAPHY_PAIRINGS[0]
  );
}

/**
 * One role turned into inline styles. `scale` shrinks the whole role uniformly
 * so the same pairing can drive a full-size specimen and a miniature dashboard
 * without a second set of sizes in the data.
 */
export function typeStyleFor(
  pairing: TypographyPairing,
  role: TypeRoleId,
  scale = 1,
): CSSProperties {
  const spec = pairing.roles[role];

  return {
    fontFamily: spec.font === "heading" ? pairing.headingStack : pairing.bodyStack,
    fontSize: `${(spec.size * scale).toFixed(4)}rem`,
    fontWeight: spec.weight,
    lineHeight: spec.lineHeight,
    letterSpacing: spec.letterSpacing,
    textTransform: spec.transform,
  };
}
