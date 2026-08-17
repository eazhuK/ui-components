import type {
  DataDisplayVariant,
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/dataDisplay/types";

/**
 * Dashboard metric widget catalogue.
 *
 * A metric widget is one number and a set of promises about it: what it is
 * compared to, which direction is good, and how much history is available. Every
 * variant here costs a different amount of data — a sparkline needs a series, a
 * gauge needs a target, a delta needs last period — so this page is as much a
 * conversation about what the product can actually compute as about layout.
 *
 * All ten show the same figure, £48.2k outstanding, up 12.4% on last month.
 */

export const METRIC_COMPONENT_ID = "metric-widget";

export type MetricFrame =
  /** Bordered panel — the standard dashboard tile. */
  | "card"
  /** No frame: tiles separated by whitespace alone. */
  | "plain"
  /** Soft tinted panel, tone taken from the metric's own status. */
  | "tinted"
  /** Dark or branded tile, for a hero figure at the top of a dashboard. */
  | "inverted"
  /** Bordered panel with a tone-coloured rule along the top edge. */
  | "accentTop";

export type MetricChart =
  | "none"
  /** A trend line: needs a series, and reads at a glance. */
  | "spark"
  /** Columns per period: shows the individual periods a line would smooth over. */
  | "bars"
  /** A rail toward a target: needs a target to exist. */
  | "progress"
  /** A ring with the percentage inside: compact, and only holds one number. */
  | "donut";

export type MetricLayout =
  /** Label, value, then the extras, top to bottom. */
  | "stack"
  /** Text on one side, chart or gauge on the other. */
  | "split"
  /** Two metrics side by side in one divided strip. */
  | "group";

export type MetricDelta = "none" | "pill" | "text";

export type MetricIcon =
  | "none"
  /** Glyph in a tinted tile beside the label. */
  | "tile"
  /** Bare glyph, the quietest way to identify a tile. */
  | "plain";

export interface MetricSpec {
  frame: MetricFrame;
  chart?: MetricChart;
  layout?: MetricLayout;
  delta?: MetricDelta;
  icon?: MetricIcon;
  /** The "vs. last month" line under the figure. */
  caption?: boolean;
  /** Draws the value at hero scale, for the one headline metric on a page. */
  hero?: boolean;
  /** Names the target the progress or gauge is measured against. */
  target?: boolean;
  density?: DensityToken;
  radius?: RadiusToken;
  shadow?: ShadowToken;
}

export const METRIC_VARIANTS: DataDisplayVariant<MetricSpec>[] = [
  {
    id: "plain-value",
    name: "Label and Value",
    description:
      "The figure and what it is called. Needs no history, no target and no comparison — which makes it the only option that is never wrong, and the least useful.",
    tags: ["default", "no data needed"],
    spec: { frame: "card", layout: "stack", delta: "none" },
  },
  {
    id: "delta-pill",
    name: "With Change",
    description:
      "A change chip against last period, coloured by whether the movement is good rather than by its direction. Costs one comparison figure and answers most questions.",
    tags: ["comparison", "recommended"],
    spec: {
      frame: "card",
      layout: "stack",
      delta: "pill",
      caption: true,
    },
  },
  {
    id: "icon-tile",
    name: "Icon Tile",
    description:
      "A glyph in a tinted tile identifies the metric before the label is read. Useful on a dashboard of eight tiles; pure decoration on a dashboard of two.",
    tags: ["scannable", "dashboards"],
    spec: {
      frame: "card",
      layout: "split",
      delta: "text",
      icon: "tile",
      caption: true,
    },
  },
  {
    id: "sparkline",
    name: "Sparkline",
    description:
      "A trend line under the figure. The cheapest way to show whether a number is drifting or spiking, and it needs a real series behind every tile.",
    tags: ["trend", "needs history"],
    spec: {
      frame: "card",
      chart: "spark",
      layout: "stack",
      delta: "pill",
    },
  },
  {
    id: "bar-periods",
    name: "Mini Bars",
    description:
      "One column per period with the current one highlighted. Keeps the individual weeks a line would smooth away, at the cost of more height and more ink.",
    tags: ["periods", "detailed"],
    spec: {
      frame: "card",
      chart: "bars",
      layout: "stack",
      delta: "text",
    },
  },
  {
    id: "progress-target",
    name: "Progress to Target",
    description:
      "A rail toward a stated goal, named underneath. Only honest where a target genuinely exists — an invented one turns a metric into a judgement.",
    tags: ["goals", "needs target"],
    spec: {
      frame: "card",
      chart: "progress",
      layout: "stack",
      target: true,
    },
  },
  {
    id: "donut-gauge",
    name: "Donut Gauge",
    description:
      "A ring with the percentage in the middle beside the figure. Compact and instantly readable; it can only ever carry one proportion, so it does not scale.",
    tags: ["percentage", "compact"],
    spec: {
      frame: "card",
      chart: "donut",
      layout: "split",
      target: true,
    },
  },
  {
    id: "kpi-strip",
    name: "KPI Strip",
    description:
      "Several metrics in one divided panel instead of one tile each. Saves a lot of space and forces every metric down to a label, a figure and a change.",
    tags: ["multiple", "space saving"],
    spec: {
      frame: "card",
      layout: "group",
      delta: "text",
    },
  },
  {
    id: "accent-top",
    name: "Accent Top Rule",
    description:
      "A tone-coloured rule along the top edge, so a wall of tiles can be read by colour as well as by number. Needs a defined tone for every metric.",
    tags: ["status", "grids"],
    spec: {
      frame: "accentTop",
      layout: "stack",
      delta: "pill",
      caption: true,
      radius: "subtle",
    },
  },
  {
    id: "inverted-hero",
    name: "Inverted Hero",
    description:
      "One dark, oversized figure with its trend behind it. Anchors the top of a dashboard, and it only works if exactly one metric is allowed to be the hero.",
    tags: ["hero", "one per page"],
    spec: {
      frame: "inverted",
      chart: "spark",
      layout: "stack",
      delta: "pill",
      hero: true,
      radius: "rounded",
      shadow: "raised",
    },
  },
];
