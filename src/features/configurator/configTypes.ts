import type { StepId } from "@/features/configurator/steps";
import { FIRST_STEP_ID } from "@/features/configurator/steps";
import { createId } from "@/lib/id";

/**
 * Shape of the persisted configuration. Bump this whenever a field is renamed
 * or retyped: `configStorage` discards any payload that does not match, so a
 * stale localStorage entry can never crash a newer build.
 */
export const CONFIG_VERSION = 1;

/** Who the configuration is for. Free text — there is no backend to validate against. */
export interface ClientInfo {
  clientName: string;
  projectName: string;
  industry: string;
  contactName: string;
  contactEmail: string;
  notes: string;
}

/** Plain hex strings so they bind straight to `<input type="color">` and print cleanly. */
export interface ColorPreferences {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  scheme: "light" | "dark" | "both";
}

export interface TypographyPreferences {
  headingFont: string;
  bodyFont: string;
  /** Body size in px; the rest of the scale is derived from `scaleRatio`. */
  baseSize: number;
  scaleRatio: number;
  headingWeight: number;
  bodyWeight: number;
  lineHeight: number;
}

export interface LayoutPreferences {
  density: "compact" | "comfortable" | "spacious";
  cornerRadius: "square" | "subtle" | "rounded" | "pill";
  borderWidth: number;
  shadowDepth: "none" | "flat" | "soft" | "elevated";
  contentWidth: "narrow" | "regular" | "wide" | "full";
}

export interface MotionPreferences {
  intensity: "none" | "subtle" | "balanced" | "expressive";
  speed: "slow" | "normal" | "fast";
  respectsReducedMotion: boolean;
}

/**
 * Preferences that apply to every component, grouped so `SET_GLOBAL_SETTING`
 * can stay a single generic action instead of one action per field.
 */
export interface GlobalPreferences {
  colors: ColorPreferences;
  typography: TypographyPreferences;
  layout: LayoutPreferences;
  motion: MotionPreferences;
}

export type GlobalSettingGroup = keyof GlobalPreferences;

/**
 * Where a single variant sits for a component. `undecided` is the absence of a
 * decision, so it is never stored — it is what a variant reads as until the user
 * picks something.
 */
export type VariantChoice = "undecided" | "acceptable" | "preferred" | "rejected";

/**
 * One UI component's outcome. Several variants can be acceptable while exactly
 * one is preferred; `preferredVariant` is always also in `selectedVariants`, and
 * `rejectedVariants` never overlaps `selectedVariants`.
 */
export interface ComponentSelection {
  componentId: string;
  selectedVariants: string[];
  preferredVariant: string | null;
  /**
   * Explicit "not this one" verdicts. Kept apart from simply-unselected so the
   * report can distinguish a variant the client ruled out from one they never
   * looked at.
   */
  rejectedVariants: string[];
  comments: string;
}

/** Reads the tri-state back out of a selection. The inverse of `SET_VARIANT_CHOICE`. */
export function getVariantChoice(
  selection: ComponentSelection,
  variantId: string,
): VariantChoice {
  if (selection.preferredVariant === variantId) return "preferred";
  if (selection.selectedVariants.includes(variantId)) return "acceptable";
  if (selection.rejectedVariants.includes(variantId)) return "rejected";

  return "undecided";
}

export interface WizardProgress {
  currentStepIndex: number;
  /** Steps the user has actually landed on, so progress reflects the real path. */
  visitedStepIds: StepId[];
}

export interface ConfigState {
  version: number;
  id: string;
  client: ClientInfo;
  /** Components in scope for this project, in the order the user added them. */
  selectedComponentIds: string[];
  /**
   * Keyed by componentId. Entries deliberately outlive deselection so that
   * removing a component and adding it back does not lose variants or comments;
   * only ids in `selectedComponentIds` are ever reported.
   */
  componentSelections: Record<string, ComponentSelection>;
  globalPreferences: GlobalPreferences;
  /** Step-level notes, separate from the per-component comments above. */
  comments: Partial<Record<StepId, string>>;
  progress: WizardProgress;
  createdAt: string;
  updatedAt: string;
}

export const DEFAULT_CLIENT_INFO: ClientInfo = {
  clientName: "",
  projectName: "",
  industry: "",
  contactName: "",
  contactEmail: "",
  notes: "",
};

export const DEFAULT_GLOBAL_PREFERENCES: GlobalPreferences = {
  colors: {
    primary: "#4f46e5",
    secondary: "#0f172a",
    accent: "#06b6d4",
    background: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    scheme: "light",
  },
  typography: {
    headingFont: "Inter",
    bodyFont: "Inter",
    baseSize: 16,
    scaleRatio: 1.25,
    headingWeight: 600,
    bodyWeight: 400,
    lineHeight: 1.5,
  },
  layout: {
    density: "comfortable",
    cornerRadius: "rounded",
    borderWidth: 1,
    shadowDepth: "soft",
    contentWidth: "regular",
  },
  motion: {
    intensity: "subtle",
    speed: "normal",
    respectsReducedMotion: true,
  },
};

export const DEFAULT_WIZARD_PROGRESS: WizardProgress = {
  currentStepIndex: 0,
  visitedStepIds: [FIRST_STEP_ID],
};

/** A component the user has not touched yet. Never stored until something changes. */
export function createComponentSelection(componentId: string): ComponentSelection {
  return {
    componentId,
    selectedVariants: [],
    preferredVariant: null,
    rejectedVariants: [],
    comments: "",
  };
}

export function createInitialConfigState(): ConfigState {
  const now = new Date().toISOString();

  return {
    version: CONFIG_VERSION,
    id: createId("config"),
    client: DEFAULT_CLIENT_INFO,
    selectedComponentIds: [],
    componentSelections: {},
    globalPreferences: DEFAULT_GLOBAL_PREFERENCES,
    comments: {},
    progress: DEFAULT_WIZARD_PROGRESS,
    createdAt: now,
    updatedAt: now,
  };
}
