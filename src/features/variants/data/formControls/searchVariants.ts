import type {
  DensityToken,
  FieldState,
  FieldSurface,
  FormControlVariant,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";

/**
 * Search catalogue.
 *
 * Search is the one field most users type in every day, so the entries here
 * differ less in decoration and more in what the field is wired to: a button, a
 * scope, a keyboard shortcut, a live result list, a filter bar.
 */

export const SEARCH_COMPONENT_ID = "search";

export type SearchPattern =
  /** Field on its own. */
  | "plain"
  /** Submit button fused to the trailing edge. */
  | "attached-button"
  /** A scope menu fused to the leading edge. */
  | "scope"
  /** Field carrying its keyboard shortcut, palette-style. */
  | "command"
  /** Field with its live results open underneath. */
  | "suggestions"
  /** Field with the active filters as chips below it. */
  | "filters"
  /** Collapsed to an icon until it is invoked. */
  | "collapsed";

export interface SearchSpec {
  surface: FieldSurface;
  pattern: SearchPattern;
  radius?: RadiusToken;
  density?: DensityToken;
  state?: FieldState;
  shadow?: ShadowToken;
  /** Which side the magnifier sits on, if it is shown at all. */
  iconSide?: "leading" | "trailing" | "none";
  /** Shows the clear affordance at the trailing edge. */
  clearable?: boolean;
}

export const SEARCH_VARIANTS: FormControlVariant<SearchSpec>[] = [
  {
    id: "outlined-leading",
    name: "Outlined with Leading Icon",
    description:
      "Bordered bar with the magnifier on the left and a clear control once something is typed. The dependable default.",
    tags: ["default", "familiar"],
    spec: {
      surface: "outline",
      pattern: "plain",
      iconSide: "leading",
      clearable: true,
    },
  },
  {
    id: "pill-filled",
    name: "Pill Filled",
    description:
      "Fully rounded on a flat tint with no border. Reads as a search box on sight and sits well in a header bar.",
    tags: ["friendly", "header"],
    spec: {
      surface: "fill",
      pattern: "plain",
      radius: "pill",
      iconSide: "leading",
      clearable: true,
    },
  },
  {
    id: "underline",
    name: "Underline Search",
    description:
      "A rule under the query and nothing else. Almost invisible until used — good inside a page, weak in a toolbar.",
    tags: ["minimal", "inline"],
    spec: { surface: "underline", pattern: "plain", iconSide: "trailing" },
  },
  {
    id: "attached-button",
    name: "With Search Button",
    description:
      "A submit button fused to the trailing edge. Right when searching is expensive and should be deliberate.",
    tags: ["explicit", "submit"],
    spec: {
      surface: "outline",
      pattern: "attached-button",
      iconSide: "none",
    },
  },
  {
    id: "scope-select",
    name: "With Scope Selector",
    description:
      "A scope menu fused to the leading edge, so the user narrows the haystack before describing the needle.",
    tags: ["large datasets", "precision"],
    spec: { surface: "outline", pattern: "scope", iconSide: "trailing" },
  },
  {
    id: "command-palette",
    name: "Command Palette",
    description:
      "Flat fill carrying its own keyboard shortcut. Signals to power users that search is reachable without the mouse.",
    tags: ["power user", "keyboard"],
    spec: {
      surface: "fill",
      pattern: "command",
      iconSide: "leading",
      density: "compact",
    },
  },
  {
    id: "suggestions",
    name: "With Live Suggestions",
    description:
      "Results appearing under the field as it is typed. The fastest route to a known record, and the most work to build.",
    tags: ["interaction", "typeahead"],
    spec: {
      surface: "outline",
      pattern: "suggestions",
      state: "focused",
      iconSide: "leading",
    },
  },
  {
    id: "filter-chips",
    name: "With Filter Chips",
    description:
      "Active filters shown as removable chips beneath the query, so a narrowed search never looks like an empty one.",
    tags: ["filters", "transparency"],
    spec: {
      surface: "outline",
      pattern: "filters",
      iconSide: "leading",
      clearable: true,
    },
  },
  {
    id: "collapsed-icon",
    name: "Collapsed Icon",
    description:
      "A single icon that expands into a field when invoked. Saves a lot of bar space, and hides the feature entirely.",
    tags: ["space saving", "progressive"],
    spec: { surface: "outline", pattern: "collapsed", radius: "pill" },
  },
  {
    id: "elevated-bar",
    name: "Elevated Bar",
    description:
      "A rounded bar floating above the page on a soft shadow. Suits search that is the main event, not a corner utility.",
    tags: ["prominent", "landing"],
    spec: {
      surface: "elevated",
      pattern: "plain",
      radius: "pill",
      density: "spacious",
      iconSide: "leading",
      clearable: true,
    },
  },
];
