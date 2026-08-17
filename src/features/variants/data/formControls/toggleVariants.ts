import type {
  DensityToken,
  FormControlVariant,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";

/**
 * Toggle catalogue.
 *
 * A toggle commits immediately — there is no Save to undo it — so these entries
 * are really about how loudly the current state is announced, from a bare
 * 26-pixel track to a full row that spells the state out in words.
 */

export const TOGGLE_COMPONENT_ID = "toggle";

/** The shape of the track the knob slides in. */
export type ToggleTrack = "pill" | "square" | "outline";

export type ToggleSize = "sm" | "md" | "lg";

export type TogglePattern =
  /** Switch beside its label. */
  | "inline"
  /** Bordered settings row: label and hint left, switch right. */
  | "card-row"
  /** Two joined buttons instead of a sliding track. */
  | "segmented"
  /** Switch followed by the state written out. */
  | "status";

export interface ToggleSpec {
  pattern: TogglePattern;
  track: ToggleTrack;
  size: ToggleSize;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Puts a tick in the knob so state does not rest on position alone. */
  knobIcon?: boolean;
  /** Writes On/Off inside the track itself. */
  trackLabels?: boolean;
  /** Shows the supporting line under the label. */
  helper?: boolean;
}

export const TOGGLE_VARIANTS: FormControlVariant<ToggleSpec>[] = [
  {
    id: "pill-switch",
    name: "Pill Switch",
    description:
      "The rounded track everyone reads as a switch on sight, filled with the primary colour when on.",
    tags: ["default", "familiar"],
    spec: { pattern: "inline", track: "pill", size: "md", helper: true },
  },
  {
    id: "square-switch",
    name: "Square Switch",
    description:
      "The same mechanism with squared-off corners. Technical and precise, and it matches a square-cornered form.",
    tags: ["technical", "geometric"],
    spec: { pattern: "inline", track: "square", size: "md", helper: true },
  },
  {
    id: "icon-knob",
    name: "Icon Knob",
    description:
      "A tick rides inside the knob, so the state does not depend on remembering which side means on.",
    tags: ["accessible", "explicit"],
    spec: {
      pattern: "inline",
      track: "pill",
      size: "md",
      knobIcon: true,
      helper: true,
    },
  },
  {
    id: "labelled-track",
    name: "Labelled Track",
    description:
      "On and Off written into the track. The least ambiguous switch there is, at the cost of a wider control.",
    tags: ["unambiguous", "wide"],
    spec: {
      pattern: "inline",
      track: "pill",
      size: "md",
      trackLabels: true,
      helper: true,
    },
  },
  {
    id: "compact",
    name: "Compact Switch",
    description:
      "Shrunk for dense tables and toolbars, where a full-size switch would dominate the row it sits in.",
    tags: ["dense", "tables"],
    spec: {
      pattern: "inline",
      track: "pill",
      size: "sm",
      density: "compact",
    },
  },
  {
    id: "card-row",
    name: "Settings Row",
    description:
      "Label and explanation on the left, switch pinned right in a bordered row. The standard preferences pattern.",
    tags: ["settings", "explanatory"],
    spec: { pattern: "card-row", track: "pill", size: "md", helper: true },
  },
  {
    id: "segmented-onoff",
    name: "Segmented On / Off",
    description:
      "Two joined buttons rather than a slider. Slower to operate, but the current state is never in doubt.",
    tags: ["explicit", "no animation"],
    spec: {
      pattern: "segmented",
      track: "pill",
      size: "md",
      density: "compact",
    },
  },
  {
    id: "outlined-track",
    name: "Outlined Track",
    description:
      "An unfilled track with a coloured knob. Quiet enough for a page that is already carrying a lot of colour.",
    tags: ["subtle", "low contrast"],
    spec: { pattern: "inline", track: "outline", size: "md", helper: true },
  },
  {
    id: "prominent",
    name: "Large Prominent",
    description:
      "Oversized with a lifted knob — an easy target on touch, and appropriate when the setting really matters.",
    tags: ["touch", "high emphasis"],
    spec: {
      pattern: "inline",
      track: "pill",
      size: "lg",
      shadow: "raised",
      helper: true,
    },
  },
  {
    id: "status-inline",
    name: "Inline Status",
    description:
      "The state spelled out beside the switch, so it survives being read aloud or printed in a report.",
    tags: ["readable", "audit"],
    spec: { pattern: "status", track: "pill", size: "md", helper: true },
  },
];
