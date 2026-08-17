import type {
  LayoutPreferences,
  MotionPreferences,
} from "@/features/configurator/configTypes";

/**
 * The handover values behind the layout preferences.
 *
 * The configurator captures intent ("comfortable", "rounded"); a specification
 * has to hand a developer numbers. These tables turn each stored preference into
 * the concrete scale that should be implemented, so the report never invents
 * values at render time.
 */

export interface TokenStep {
  name: string;
  value: string;
  usage: string;
}

export interface SpacingSpec {
  label: string;
  description: string;
  baseUnit: string;
  steps: TokenStep[];
}

export const SPACING_SPECS: Record<LayoutPreferences["density"], SpacingSpec> = {
  compact: {
    label: "Compact",
    description:
      "A 4px base unit. Fits the most information per screen — suited to dashboards and back-office tools.",
    baseUnit: "4px",
    steps: [
      { name: "xs", value: "2px", usage: "Icon to label gaps" },
      { name: "sm", value: "4px", usage: "Inside dense controls" },
      { name: "md", value: "8px", usage: "Control padding, table cells" },
      { name: "lg", value: "12px", usage: "Card padding" },
      { name: "xl", value: "16px", usage: "Gap between cards" },
      { name: "2xl", value: "24px", usage: "Section spacing" },
    ],
  },
  comfortable: {
    label: "Comfortable",
    description:
      "An 8px base unit. The balanced default: readable without wasting vertical space.",
    baseUnit: "8px",
    steps: [
      { name: "xs", value: "4px", usage: "Icon to label gaps" },
      { name: "sm", value: "8px", usage: "Inside controls" },
      { name: "md", value: "12px", usage: "Control padding, table cells" },
      { name: "lg", value: "20px", usage: "Card padding" },
      { name: "xl", value: "32px", usage: "Gap between cards" },
      { name: "2xl", value: "48px", usage: "Section spacing" },
    ],
  },
  spacious: {
    label: "Spacious",
    description:
      "An 8px base unit on a wider scale. Marketing-grade breathing room, fewer elements per screen.",
    baseUnit: "8px",
    steps: [
      { name: "xs", value: "8px", usage: "Icon to label gaps" },
      { name: "sm", value: "16px", usage: "Inside controls" },
      { name: "md", value: "24px", usage: "Control padding, table cells" },
      { name: "lg", value: "32px", usage: "Card padding" },
      { name: "xl", value: "48px", usage: "Gap between cards" },
      { name: "2xl", value: "80px", usage: "Section spacing" },
    ],
  },
};

export interface RadiusSpec {
  label: string;
  description: string;
  /** `px` drives the printed sample shapes; `value` is the implementation value. */
  steps: Array<TokenStep & { px: number }>;
}

export const RADIUS_SPECS: Record<
  LayoutPreferences["cornerRadius"],
  RadiusSpec
> = {
  square: {
    label: "Square",
    description: "No rounding anywhere. Technical, precise, uncompromising.",
    steps: [
      { name: "Control", value: "0px", px: 0, usage: "Buttons, inputs, chips" },
      { name: "Container", value: "0px", px: 0, usage: "Cards, panels, modals" },
      { name: "Pill", value: "0px", px: 0, usage: "Badges, toggles" },
    ],
  },
  subtle: {
    label: "Subtle",
    description: "Barely-there rounding that softens edges without a visible curve.",
    steps: [
      { name: "Control", value: "4px", px: 4, usage: "Buttons, inputs, chips" },
      { name: "Container", value: "6px", px: 6, usage: "Cards, panels, modals" },
      { name: "Pill", value: "9999px", px: 16, usage: "Badges, toggles" },
    ],
  },
  rounded: {
    label: "Rounded",
    description: "Clearly rounded corners. The friendly, contemporary product default.",
    steps: [
      { name: "Control", value: "8px", px: 8, usage: "Buttons, inputs, chips" },
      { name: "Container", value: "12px", px: 12, usage: "Cards, panels, modals" },
      { name: "Pill", value: "9999px", px: 16, usage: "Badges, toggles" },
    ],
  },
  pill: {
    label: "Pill",
    description: "Fully rounded controls against softly rounded containers. Playful and approachable.",
    steps: [
      { name: "Control", value: "9999px", px: 16, usage: "Buttons, inputs, chips" },
      { name: "Container", value: "16px", px: 16, usage: "Cards, panels, modals" },
      { name: "Pill", value: "9999px", px: 16, usage: "Badges, toggles" },
    ],
  },
};

export const CONTENT_WIDTH_LABELS: Record<
  LayoutPreferences["contentWidth"],
  string
> = {
  narrow: "Narrow · 768px measure",
  regular: "Regular · 1024px measure",
  wide: "Wide · 1280px measure",
  full: "Full bleed · no maximum",
};

export const SHADOW_LABELS: Record<LayoutPreferences["shadowDepth"], string> = {
  none: "None · separation by borders alone",
  flat: "Flat · 1px hairline shadow",
  soft: "Soft · low-blur ambient shadow",
  elevated: "Elevated · pronounced drop shadow",
};

export const DENSITY_LABELS: Record<LayoutPreferences["density"], string> = {
  compact: "Compact",
  comfortable: "Comfortable",
  spacious: "Spacious",
};

export const MOTION_INTENSITY_LABELS: Record<
  MotionPreferences["intensity"],
  string
> = {
  none: "None · state changes are instant",
  subtle: "Subtle · short fades and colour transitions",
  balanced: "Balanced · fades plus modest movement",
  expressive: "Expressive · movement is part of the identity",
};

export const MOTION_SPEED_LABELS: Record<MotionPreferences["speed"], string> = {
  slow: "Slow · 300–400ms",
  normal: "Normal · 150–250ms",
  fast: "Fast · 80–120ms",
};
