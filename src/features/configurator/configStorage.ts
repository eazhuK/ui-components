import { STEP_IDS, isStepId } from "@/features/configurator/steps";
import {
  CONFIG_VERSION,
  createInitialConfigState,
  type ComponentSelection,
  type ConfigState,
  type GlobalPreferences,
} from "@/features/configurator/configTypes";

const STORAGE_KEY = "ui-design-preference-configurator:config:v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function readStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.filter((entry): entry is string => typeof entry === "string");
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

/**
 * Rebuilds a settings group from `fallback`, keeping a stored value only when it
 * is present and of the same primitive type. Keys absent from `fallback` are
 * dropped, so a setting removed in a later build cannot resurrect itself.
 *
 * Union-typed fields (`density`, `scheme`, …) are only checked as strings — a
 * hand-edited localStorage entry can still hold a nonsense label. That is
 * acceptable here: the UI renders from a fixed option list, so an unknown value
 * shows as "nothing chosen" rather than breaking anything.
 */
function mergeGroup<T extends object>(fallback: T, raw: unknown): T {
  if (!isRecord(raw)) return fallback;

  const merged = { ...fallback };

  for (const key of Object.keys(fallback) as Array<keyof T & string>) {
    const stored = raw[key];

    if (stored !== undefined && typeof stored === typeof fallback[key]) {
      merged[key as keyof T] = stored as T[keyof T];
    }
  }

  return merged;
}

function reviveGlobalPreferences(
  fallback: GlobalPreferences,
  raw: unknown,
): GlobalPreferences {
  if (!isRecord(raw)) return fallback;

  return {
    colors: mergeGroup(fallback.colors, raw.colors),
    typography: mergeGroup(fallback.typography, raw.typography),
    layout: mergeGroup(fallback.layout, raw.layout),
    motion: mergeGroup(fallback.motion, raw.motion),
  };
}

function reviveComponentSelections(
  raw: unknown,
): Record<string, ComponentSelection> {
  if (!isRecord(raw)) return {};

  const selections: Record<string, ComponentSelection> = {};

  for (const [componentId, entry] of Object.entries(raw)) {
    if (!isRecord(entry)) continue;

    const selectedVariants = unique(readStringArray(entry.selectedVariants));
    const preferred = entry.preferredVariant;

    selections[componentId] = {
      componentId,
      selectedVariants,
      // Keep the invariant the reducer maintains: preferred implies acceptable.
      preferredVariant:
        typeof preferred === "string" && selectedVariants.includes(preferred)
          ? preferred
          : null,
      // Absent in configurations saved before rejections existed, hence `[]`.
      // Acceptable always wins over rejected so the two sets stay disjoint.
      rejectedVariants: unique(readStringArray(entry.rejectedVariants)).filter(
        (variantId) => !selectedVariants.includes(variantId),
      ),
      comments: readString(entry.comments, ""),
    };
  }

  return selections;
}

function reviveComments(raw: unknown): ConfigState["comments"] {
  if (!isRecord(raw)) return {};

  const comments: ConfigState["comments"] = {};

  for (const [stepId, comment] of Object.entries(raw)) {
    if (isStepId(stepId) && typeof comment === "string") {
      comments[stepId] = comment;
    }
  }

  return comments;
}

function reviveProgress(
  fallback: ConfigState["progress"],
  raw: unknown,
): ConfigState["progress"] {
  if (!isRecord(raw)) return fallback;

  const storedIndex = raw.currentStepIndex;
  const visitedStepIds = unique(readStringArray(raw.visitedStepIds)).filter(
    isStepId,
  );

  return {
    // The step registry can shrink between builds, so clamp rather than trust.
    currentStepIndex:
      typeof storedIndex === "number" && Number.isInteger(storedIndex)
        ? Math.min(Math.max(storedIndex, 0), STEP_IDS.length - 1)
        : fallback.currentStepIndex,
    visitedStepIds:
      visitedStepIds.length > 0 ? visitedStepIds : fallback.visitedStepIds,
  };
}

/**
 * Turns unknown parsed JSON into a usable `ConfigState`, filling every gap from
 * a fresh default. Returns `null` only when the payload is not a configuration
 * of this version at all — anything else is repaired rather than thrown away,
 * so a partially stale entry still restores the user's work.
 */
export function reviveConfigState(raw: unknown): ConfigState | null {
  if (!isRecord(raw) || raw.version !== CONFIG_VERSION) return null;

  const fallback = createInitialConfigState();

  return {
    version: CONFIG_VERSION,
    id: readString(raw.id, fallback.id),
    client: mergeGroup(fallback.client, raw.client),
    selectedComponentIds: unique(readStringArray(raw.selectedComponentIds)),
    componentSelections: reviveComponentSelections(raw.componentSelections),
    globalPreferences: reviveGlobalPreferences(
      fallback.globalPreferences,
      raw.globalPreferences,
    ),
    comments: reviveComments(raw.comments),
    progress: reviveProgress(fallback.progress, raw.progress),
    createdAt: readString(raw.createdAt, fallback.createdAt),
    updatedAt: readString(raw.updatedAt, fallback.updatedAt),
  };
}

/**
 * Reads the saved configuration. Every failure mode — no entry, corrupt JSON,
 * an older version, storage disabled in private browsing — resolves to `null`
 * so the provider can fall back to a fresh configuration.
 */
export function loadConfigState(): ConfigState | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) return null;

    return reviveConfigState(JSON.parse(stored));
  } catch {
    return null;
  }
}

/** Best-effort write: a full or blocked storage must not break the wizard. */
export function saveConfigState(state: ConfigState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignored on purpose — the in-memory state stays authoritative.
  }
}

export function clearStoredConfigState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignored on purpose, as above.
  }
}
