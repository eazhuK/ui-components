import type {
  FeedbackVariant,
  RadiusToken,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Progress catalogue — a measured amount, shown as a shape.
 *
 * Every entry is 68% of the way through the same import of the same 480
 * records, so the comparison is only about how the figure is expressed: a rail,
 * an arc, blocks, milestones, or a meter against a limit. Anything that cannot
 * be measured belongs in the loading section instead.
 */

export const PROGRESS_COMPONENT_ID = "progress";

export type ProgressKind =
  /** A horizontal rail. */
  | "linear"
  /** A circular arc. */
  | "ring"
  /** Discrete blocks filled left to right. */
  | "segmented"
  /** Named milestones with a rail between them. */
  | "steps"
  /** One rail carrying several statuses at once. */
  | "stacked"
  /** A rail read against a limit rather than against 100%. */
  | "meter";

export type ValuePlacement =
  | "none"
  /** Above the rail, opposite the label. */
  | "above"
  /** After the rail, on the same line. */
  | "right"
  /** Inside the filled part of the rail. */
  | "inside"
  /** In the middle of a ring. */
  | "center";

export interface ProgressSpec {
  kind: ProgressKind;
  tone: StatusTone;
  value: ValuePlacement;
  /** A line naming what is being measured. */
  label?: boolean;
  /** A second line giving the raw counts behind the percentage. */
  detail?: boolean;
  thickness?: "hairline" | "slim" | "regular" | "thick";
  radius?: RadiusToken;
  /** A hatch across the filled part. */
  striped?: boolean;
  /** Fades the fill from the primary role toward the accent role. */
  gradient?: boolean;
  /** A marker on the track showing a limit. */
  threshold?: boolean;
  /** Drawn small enough to sit on one line beside its label. */
  compact?: boolean;
}

export const PROGRESS_VARIANTS: FeedbackVariant<ProgressSpec>[] = [
  {
    id: "linear-labelled",
    name: "Labelled Bar",
    description:
      "Label and percentage above the rail, raw counts below it. Everything a progress bar can say, said once — and the safest default.",
    tags: ["default", "explicit"],
    spec: {
      kind: "linear",
      tone: "brand",
      value: "above",
      label: true,
      detail: true,
      thickness: "regular",
    },
  },
  {
    id: "linear-slim",
    name: "Slim Rail",
    description:
      "A hairline rail with no figures at all. Takes almost no space, and it is the right choice only where the exact amount does not matter.",
    tags: ["minimal", "ambient"],
    spec: {
      kind: "linear",
      tone: "brand",
      value: "none",
      thickness: "hairline",
      label: true,
    },
  },
  {
    id: "value-inside",
    name: "Value Inside",
    description:
      "A thick rail carrying the percentage within the fill. Compact and readable, until the figure is small enough to fall off its own bar.",
    tags: ["compact", "self labelled"],
    spec: {
      kind: "linear",
      tone: "brand",
      value: "inside",
      thickness: "thick",
      radius: "pill",
      label: true,
    },
  },
  {
    id: "segmented-blocks",
    name: "Segmented Blocks",
    description:
      "Five discrete blocks instead of a continuous rail. Reads as a count of stages, so use it where progress really does move in jumps.",
    tags: ["discrete", "stages"],
    spec: {
      kind: "segmented",
      tone: "brand",
      value: "right",
      label: true,
      thickness: "regular",
      radius: "subtle",
    },
  },
  {
    id: "ring-centre",
    name: "Ring",
    description:
      "An arc with the figure in the middle. Holds its meaning at any width, which is why it survives in dashboards and tiles.",
    tags: ["circular", "dashboards"],
    spec: {
      kind: "ring",
      tone: "brand",
      value: "center",
      label: true,
    },
  },
  {
    id: "ring-inline",
    name: "Inline Ring",
    description:
      "A small arc beside its label on one line. The densest way to carry progress in a table row or a list item.",
    tags: ["dense", "tables"],
    spec: {
      kind: "ring",
      tone: "brand",
      value: "right",
      label: true,
      detail: true,
      compact: true,
    },
  },
  {
    id: "milestone-steps",
    name: "Milestones",
    description:
      "Named stages on the rail, completed ones ticked. Says what is left rather than how much, which suits pipelines more than percentages.",
    tags: ["named stages", "pipeline"],
    spec: {
      kind: "steps",
      tone: "brand",
      value: "none",
      label: true,
      thickness: "slim",
    },
  },
  {
    id: "stacked-status",
    name: "Stacked Statuses",
    description:
      "One rail split between posted, pending and failed, with a legend. The only entry that can show progress and trouble at the same time.",
    tags: ["multi series", "status"],
    spec: {
      kind: "stacked",
      tone: "brand",
      value: "none",
      label: true,
      thickness: "regular",
      radius: "pill",
    },
  },
  {
    id: "gradient-striped",
    name: "Gradient Stripes",
    description:
      "A hatched fill fading toward the accent colour. Decorative — it makes an active process look active, and adds nothing to a static figure.",
    tags: ["decorative", "active"],
    spec: {
      kind: "linear",
      tone: "brand",
      value: "above",
      label: true,
      thickness: "thick",
      radius: "pill",
      striped: true,
      gradient: true,
    },
  },
  {
    id: "meter-threshold",
    name: "Meter with Limit",
    description:
      "Read against a plan limit rather than against 100%, and it changes colour as it approaches. A quota, not a task.",
    tags: ["quota", "threshold"],
    spec: {
      kind: "meter",
      tone: "warning",
      value: "right",
      label: true,
      detail: true,
      thickness: "regular",
      radius: "pill",
      threshold: true,
    },
  },
];
