import type {
  ActiveTreatment,
  DensityToken,
  NavigationVariant,
  NavTone,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/navigation/types";

/**
 * Tabs catalogue.
 *
 * Tabs switch a view without leaving the page, so the entries here are judged on
 * one thing above all: how obviously the strip belongs to the panel underneath
 * it. That is why the enclosed, the ruled and the tracked variants read so
 * differently despite showing the same three labels.
 */

export const TABS_COMPONENT_ID = "tabs";

export type TabsPattern =
  /** A horizontal strip above the panel. */
  | "strip"
  /** Tabs framed as folder tabs joined to the panel's top edge. */
  | "enclosed"
  /** A column of tabs beside the panel. */
  | "vertical"
  /** A strip that runs out of room and scrolls. */
  | "scrollable";

export interface TabsSpec {
  pattern: TabsPattern;
  tone: NavTone;
  active: ActiveTreatment;
  radius?: RadiusToken;
  density?: DensityToken;
  shadow?: ShadowToken;
  /** Hairline along the full width of the strip, behind the active marker. */
  rail?: boolean;
  /** Draws the tabs inside a shaded track, segmented-control style. */
  track?: boolean;
  /** Icon above the label rather than beside it. */
  stacked?: boolean;
  icons?: boolean;
  /** Count badges after each label. */
  counts?: boolean;
  /** Tabs divide the available width equally instead of hugging their labels. */
  fullWidth?: boolean;
}

export const TABS_VARIANTS: NavigationVariant<TabsSpec>[] = [
  {
    id: "underline-strip",
    name: "Underline Strip",
    description:
      "Labels on a ruled baseline with the active tab underlined. Unambiguous, cheap to build, and it survives any number of tabs.",
    tags: ["default", "familiar"],
    spec: {
      pattern: "strip",
      tone: "transparent",
      active: "underline",
      rail: true,
    },
  },
  {
    id: "pill-track",
    name: "Pill Track",
    description:
      "The strip sits in a shaded track and the active tab is a filled pill. Reads as a filter rather than as a change of page.",
    tags: ["filter", "compact"],
    spec: {
      pattern: "strip",
      tone: "sunken",
      active: "pill",
      radius: "pill",
      track: true,
    },
  },
  {
    id: "enclosed-folder",
    name: "Enclosed Folder",
    description:
      "Each tab is framed and the active one joins the panel by breaking its top rule. The clearest statement that the strip owns the panel.",
    tags: ["explicit", "classic"],
    spec: {
      pattern: "enclosed",
      tone: "transparent",
      active: "weight",
      radius: "subtle",
      rail: true,
    },
  },
  {
    id: "boxed-outline",
    name: "Boxed Outline",
    description:
      "Separate outlined boxes with the active one ringed in the accent. Works where the tabs are not directly above their content.",
    tags: ["detached", "outlined"],
    spec: {
      pattern: "strip",
      tone: "transparent",
      active: "outline",
      radius: "subtle",
    },
  },
  {
    id: "vertical-left",
    name: "Vertical Left",
    description:
      "A column of tabs beside the panel, current one marked on its leading edge. The only entry that takes long labels without wrapping.",
    tags: ["long labels", "settings"],
    spec: {
      pattern: "vertical",
      tone: "transparent",
      active: "edge-bar",
    },
  },
  {
    id: "icon-stacked",
    name: "Stacked Icons",
    description:
      "Icon above label, underlined when active. A taller strip that reads at a glance and gives each tab a memorable shape.",
    tags: ["icon led", "touch"],
    spec: {
      pattern: "strip",
      tone: "transparent",
      active: "underline",
      rail: true,
      stacked: true,
      icons: true,
    },
  },
  {
    id: "counted-soft",
    name: "Counted, Soft Fill",
    description:
      "Every tab carries how much is behind it, and the active tab is a soft tint rather than a rule. Useful when the counts drive the choice.",
    tags: ["counts", "quiet"],
    spec: {
      pattern: "strip",
      tone: "transparent",
      active: "soft",
      radius: "rounded",
      counts: true,
    },
  },
  {
    id: "overline-block",
    name: "Overline Block",
    description:
      "A tinted block topped by an accent bar, so the tab reads as a card hanging from the marker. Strong even on a busy page.",
    tags: ["high contrast", "dense pages"],
    spec: {
      pattern: "strip",
      tone: "transparent",
      active: "overline",
      radius: "subtle",
      rail: true,
    },
  },
  {
    id: "scrollable-overflow",
    name: "Scrollable Overflow",
    description:
      "More tabs than the strip can hold, faded at the edge with a control to reach the rest. The honest answer to too many tabs.",
    tags: ["many tabs", "responsive"],
    spec: {
      pattern: "scrollable",
      tone: "transparent",
      active: "underline",
      rail: true,
    },
  },
  {
    id: "segmented-raised",
    name: "Segmented Raised",
    description:
      "A sunken track with the active tab lifted out of it on a neutral surface. Familiar from system settings; it needs a shadow to work.",
    tags: ["segmented", "system"],
    spec: {
      pattern: "strip",
      tone: "sunken",
      active: "raised",
      radius: "rounded",
      track: true,
      fullWidth: true,
    },
  },
];
