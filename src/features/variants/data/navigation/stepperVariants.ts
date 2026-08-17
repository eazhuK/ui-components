import type {
  DensityToken,
  NavEdge,
  NavigationVariant,
  NavTone,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/navigation/types";

/**
 * Stepper catalogue.
 *
 * A stepper is a promise about length: it says how many steps there are and how
 * many are left. The entries differ in how much of that promise they keep — a
 * numbered rail names every step, a progress bar only counts them — and in
 * whether the steps are shown as a route or as a checklist.
 */

export const STEPPER_COMPONENT_ID = "stepper";

export type StepperPattern =
  /** Markers in a row, joined left to right. */
  | "horizontal"
  /** Markers in a column, joined top to bottom. */
  | "vertical"
  /** Each step a panel of its own. */
  | "cards"
  /** Interlocking arrow segments. */
  | "ribbon"
  /** One continuous bar, no per-step markers. */
  | "bar"
  /** One bar divided into a segment per step. */
  | "segments"
  /** A single line of text plus a slim rail. */
  | "compact"
  /** Steps as a list of things to tick off. */
  | "checklist"
  /** Position dots and a count, nothing named. */
  | "dots";

/** What stands in for a step. */
export type StepMarker = "number" | "icon" | "dot" | "tick" | "none";

/** How consecutive markers are joined. */
export type StepConnector = "line" | "dashed" | "none";

/** How much each step says about itself. */
export type StepLabels = "none" | "label" | "label-hint";

export interface StepperSpec {
  pattern: StepperPattern;
  marker: StepMarker;
  connector: StepConnector;
  labels: StepLabels;
  tone: NavTone;
  edge: NavEdge;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Finished steps drop their number for a tick. */
  tickCompleted?: boolean;
  /** Thicker markers and connectors, for a bolder rail. */
  heavy?: boolean;
}

export const STEPPER_VARIANTS: NavigationVariant<StepperSpec>[] = [
  {
    id: "numbered-rail",
    name: "Numbered Rail",
    description:
      "Numbered circles joined left to right, finished steps ticked and named. Says exactly how long the flow is before anyone starts it.",
    tags: ["default", "explicit"],
    spec: {
      pattern: "horizontal",
      marker: "number",
      connector: "line",
      labels: "label",
      tone: "transparent",
      edge: "none",
      tickCompleted: true,
    },
  },
  {
    id: "icon-rail",
    name: "Icon Rail",
    description:
      "Each step carries its own glyph on a heavier connector, so the flow is recognised by shape rather than counted. Needs steps that icon well.",
    tags: ["icon led", "memorable"],
    spec: {
      pattern: "horizontal",
      marker: "icon",
      connector: "line",
      labels: "label",
      tone: "transparent",
      edge: "none",
      heavy: true,
    },
  },
  {
    id: "vertical-timeline",
    name: "Vertical Timeline",
    description:
      "A column with room for a line of guidance under every step. The only entry that explains the steps as well as counting them.",
    tags: ["descriptive", "long forms"],
    spec: {
      pattern: "vertical",
      marker: "number",
      connector: "line",
      labels: "label-hint",
      tone: "transparent",
      edge: "none",
      tickCompleted: true,
    },
  },
  {
    id: "step-cards",
    name: "Step Cards",
    description:
      "Every step is a panel, the current one lifted out of the row. Weighty and legible; it takes the most horizontal room of any entry here.",
    tags: ["prominent", "wizard"],
    spec: {
      pattern: "cards",
      marker: "number",
      connector: "none",
      labels: "label",
      tone: "surface",
      edge: "all",
      radius: "rounded",
      shadow: "soft",
      tickCompleted: true,
    },
  },
  {
    id: "chevron-ribbon",
    name: "Chevron Ribbon",
    description:
      "Interlocking arrows filled up to the current step. Reads as a pipeline, and it cannot be made to fit more than about five steps.",
    tags: ["process", "directional"],
    spec: {
      pattern: "ribbon",
      marker: "none",
      connector: "none",
      labels: "label",
      tone: "transparent",
      edge: "none",
      radius: "subtle",
    },
  },
  {
    id: "progress-bar",
    name: "Labelled Progress Bar",
    description:
      "One continuous bar with the step named beside its percentage. Cheapest to build, and it never promises what the later steps are.",
    tags: ["minimal", "unknown steps"],
    spec: {
      pattern: "bar",
      marker: "none",
      connector: "none",
      labels: "label",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "segmented-bar",
    name: "Segmented Bar",
    description:
      "The bar divided into one segment per step, filled as they complete. Keeps the count of a numbered rail in a fraction of the height.",
    tags: ["compact", "counted"],
    spec: {
      pattern: "segments",
      marker: "none",
      connector: "none",
      labels: "label",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "dot-progress",
    name: "Dot Progress",
    description:
      "Dots and a count, nothing named. Right where the steps are self-evident and the flow has to stay out of the way.",
    tags: ["quiet", "onboarding"],
    spec: {
      pattern: "dots",
      marker: "dot",
      connector: "none",
      labels: "none",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "compact-inline",
    name: "Compact Inline",
    description:
      "Position and step name on one line above a slim rail. Built for a narrow column, where a numbered rail would truncate every label.",
    tags: ["mobile", "narrow"],
    spec: {
      pattern: "compact",
      marker: "none",
      connector: "none",
      labels: "label",
      tone: "transparent",
      edge: "none",
    },
  },
  {
    id: "checklist",
    name: "Checklist",
    description:
      "Steps as things to tick off, with no connector between them. Reads as work outstanding rather than as a route, and tolerates being done out of order.",
    tags: ["task list", "flexible order"],
    spec: {
      pattern: "checklist",
      marker: "tick",
      connector: "none",
      labels: "label-hint",
      tone: "transparent",
      edge: "none",
    },
  },
];
