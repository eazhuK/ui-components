import { STEP_IDS } from "@/features/configurator/steps";
import type {
  ConfigAction,
  GlobalSettingUpdate,
} from "@/features/configurator/configActions";
import {
  createComponentSelection,
  createInitialConfigState,
  type ComponentSelection,
  type ConfigState,
  type GlobalPreferences,
} from "@/features/configurator/configTypes";

function touch(state: ConfigState): ConfigState {
  return { ...state, updatedAt: new Date().toISOString() };
}

/** Existing entry if there is one, otherwise a blank selection — never undefined. */
function readSelection(
  state: ConfigState,
  componentId: string,
): ComponentSelection {
  return (
    state.componentSelections[componentId] ??
    createComponentSelection(componentId)
  );
}

function without(values: string[], value: string): string[] {
  return values.filter((entry) => entry !== value);
}

function withValue(values: string[], value: string): string[] {
  return values.includes(value) ? values : [...values, value];
}

function writeSelection(
  state: ConfigState,
  selection: ComponentSelection,
): ConfigState {
  return touch({
    ...state,
    componentSelections: {
      ...state.componentSelections,
      [selection.componentId]: selection,
    },
  });
}

/**
 * The single cast in this module. `GlobalSettingUpdate` has already proven that
 * `key` belongs to `group` and that `value` matches it; TypeScript just cannot
 * follow a computed key drawn from a union back to the concrete group type.
 */
function applyGlobalSetting(
  preferences: GlobalPreferences,
  update: GlobalSettingUpdate,
): GlobalPreferences {
  return {
    ...preferences,
    [update.group]: {
      ...preferences[update.group],
      [update.key]: update.value,
    },
  } as GlobalPreferences;
}

/**
 * Moves within the step registry, clamped to its bounds. Returns the same state
 * object when the move is a no-op so the persistence effect stays quiet at the
 * ends of the wizard.
 */
function goToStepIndex(state: ConfigState, index: number): ConfigState {
  const clamped = Math.min(Math.max(index, 0), STEP_IDS.length - 1);

  if (clamped === state.progress.currentStepIndex) return state;

  const stepId = STEP_IDS[clamped];
  const { visitedStepIds } = state.progress;

  return touch({
    ...state,
    progress: {
      currentStepIndex: clamped,
      visitedStepIds: visitedStepIds.includes(stepId)
        ? visitedStepIds
        : [...visitedStepIds, stepId],
    },
  });
}

export function configReducer(
  state: ConfigState,
  action: ConfigAction,
): ConfigState {
  switch (action.type) {
    case "SET_CLIENT":
      return touch({
        ...state,
        client: { ...state.client, ...action.client },
      });

    case "SELECT_COMPONENT": {
      if (state.selectedComponentIds.includes(action.componentId)) return state;

      return touch({
        ...state,
        selectedComponentIds: [
          ...state.selectedComponentIds,
          action.componentId,
        ],
        // Seed the entry so consumers can read a selection the moment a
        // component is in scope. Re-selecting keeps any earlier answers.
        componentSelections: {
          ...state.componentSelections,
          [action.componentId]: readSelection(state, action.componentId),
        },
      });
    }

    case "DESELECT_COMPONENT": {
      if (!state.selectedComponentIds.includes(action.componentId)) return state;

      return touch({
        ...state,
        selectedComponentIds: state.selectedComponentIds.filter(
          (componentId) => componentId !== action.componentId,
        ),
      });
    }

    case "SELECT_VARIANT": {
      const selection = readSelection(state, action.componentId);
      const wasSelected = selection.selectedVariants.includes(action.variantId);

      return writeSelection(state, {
        ...selection,
        selectedVariants: wasSelected
          ? without(selection.selectedVariants, action.variantId)
          : withValue(selection.selectedVariants, action.variantId),
        // Accepting a variant withdraws any earlier rejection of it.
        rejectedVariants: wasSelected
          ? selection.rejectedVariants
          : without(selection.rejectedVariants, action.variantId),
        // A variant that is no longer acceptable cannot stay the preferred one.
        preferredVariant:
          wasSelected && selection.preferredVariant === action.variantId
            ? null
            : selection.preferredVariant,
      });
    }

    case "SET_PREFERRED_VARIANT": {
      const selection = readSelection(state, action.componentId);

      if (action.variantId === null) {
        return writeSelection(state, { ...selection, preferredVariant: null });
      }

      return writeSelection(state, {
        ...selection,
        preferredVariant: action.variantId,
        // Preferring a variant implies accepting it, and un-rejecting it.
        selectedVariants: withValue(selection.selectedVariants, action.variantId),
        rejectedVariants: without(selection.rejectedVariants, action.variantId),
      });
    }

    /**
     * The one place all three verdicts are expressed together, which is what
     * keeps the invariants readable: exactly one preferred variant, acceptable
     * and rejected sets that cannot overlap, and `undecided` storing nothing.
     */
    case "SET_VARIANT_CHOICE": {
      const selection = readSelection(state, action.componentId);
      const { variantId } = action;
      const wasPreferred = selection.preferredVariant === variantId;

      switch (action.choice) {
        case "preferred":
          return writeSelection(state, {
            ...selection,
            selectedVariants: withValue(selection.selectedVariants, variantId),
            rejectedVariants: without(selection.rejectedVariants, variantId),
            preferredVariant: variantId,
          });

        case "acceptable":
          return writeSelection(state, {
            ...selection,
            selectedVariants: withValue(selection.selectedVariants, variantId),
            rejectedVariants: without(selection.rejectedVariants, variantId),
            // Demoting the preferred variant leaves the component without one.
            preferredVariant: wasPreferred ? null : selection.preferredVariant,
          });

        case "rejected":
          return writeSelection(state, {
            ...selection,
            selectedVariants: without(selection.selectedVariants, variantId),
            rejectedVariants: withValue(selection.rejectedVariants, variantId),
            preferredVariant: wasPreferred ? null : selection.preferredVariant,
          });

        case "undecided":
          return writeSelection(state, {
            ...selection,
            selectedVariants: without(selection.selectedVariants, variantId),
            rejectedVariants: without(selection.rejectedVariants, variantId),
            preferredVariant: wasPreferred ? null : selection.preferredVariant,
          });
      }
    }

    case "SET_COMMENT": {
      if (action.scope === "component") {
        const selection = readSelection(state, action.componentId);

        return writeSelection(state, {
          ...selection,
          comments: action.comment,
        });
      }

      return touch({
        ...state,
        comments: { ...state.comments, [action.stepId]: action.comment },
      });
    }

    case "SET_GLOBAL_SETTING":
      return touch({
        ...state,
        globalPreferences: applyGlobalSetting(state.globalPreferences, action),
      });

    case "NEXT_STEP":
      return goToStepIndex(state, state.progress.currentStepIndex + 1);

    case "PREVIOUS_STEP":
      return goToStepIndex(state, state.progress.currentStepIndex - 1);

    case "LOAD_CONFIG":
      return action.config;

    case "RESET_CONFIG":
      return createInitialConfigState();

    default:
      return state;
  }
}
