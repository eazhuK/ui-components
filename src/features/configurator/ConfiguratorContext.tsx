import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { createId } from "@/lib/id";
import { STEP_IDS, type StepId } from "@/features/configurator/steps";
import type {
  Configuration,
  ConfigurationMeta,
  Selections,
} from "@/features/configurator/types";

interface ConfiguratorState {
  /** The configuration currently being edited, if any. */
  draft: Configuration | null;
  /** Configurations the user has finished, newest first. */
  completed: Configuration[];
}

type Action =
  | { type: "draft/create"; meta: ConfigurationMeta }
  | { type: "draft/updateMeta"; meta: Partial<ConfigurationMeta> }
  | { type: "draft/setSelection"; stepId: StepId; optionId: string }
  | { type: "draft/discard" }
  | { type: "draft/complete" };

const initialState: ConfiguratorState = {
  draft: null,
  completed: [],
};

function touch(configuration: Configuration): Configuration {
  return { ...configuration, updatedAt: new Date().toISOString() };
}

function reducer(state: ConfiguratorState, action: Action): ConfiguratorState {
  switch (action.type) {
    case "draft/create": {
      const now = new Date().toISOString();

      return {
        ...state,
        draft: {
          id: createId(),
          meta: action.meta,
          selections: {},
          status: "draft",
          createdAt: now,
          updatedAt: now,
        },
      };
    }

    case "draft/updateMeta": {
      if (!state.draft) return state;

      return {
        ...state,
        draft: touch({
          ...state.draft,
          meta: { ...state.draft.meta, ...action.meta },
        }),
      };
    }

    case "draft/setSelection": {
      if (!state.draft) return state;

      return {
        ...state,
        draft: touch({
          ...state.draft,
          selections: {
            ...state.draft.selections,
            [action.stepId]: action.optionId,
          },
        }),
      };
    }

    case "draft/discard":
      return { ...state, draft: null };

    case "draft/complete": {
      if (!state.draft) return state;

      const finished = touch({ ...state.draft, status: "completed" });

      return {
        draft: finished,
        completed: [
          finished,
          ...state.completed.filter((entry) => entry.id !== finished.id),
        ],
      };
    }

    default:
      return state;
  }
}

interface ConfiguratorContextValue extends ConfiguratorState {
  createDraft: (meta: ConfigurationMeta) => void;
  updateMeta: (meta: Partial<ConfigurationMeta>) => void;
  setSelection: (stepId: StepId, optionId: string) => void;
  discardDraft: () => void;
  completeDraft: () => void;
  /** Steps that still have no selection, in wizard order. */
  missingStepIds: StepId[];
  completedStepCount: number;
  totalStepCount: number;
  isDraftComplete: boolean;
}

const ConfiguratorContext = createContext<ConfiguratorContextValue | null>(null);

export function ConfiguratorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const createDraft = useCallback(
    (meta: ConfigurationMeta) => dispatch({ type: "draft/create", meta }),
    [],
  );

  const updateMeta = useCallback(
    (meta: Partial<ConfigurationMeta>) =>
      dispatch({ type: "draft/updateMeta", meta }),
    [],
  );

  const setSelection = useCallback(
    (stepId: StepId, optionId: string) =>
      dispatch({ type: "draft/setSelection", stepId, optionId }),
    [],
  );

  const discardDraft = useCallback(() => dispatch({ type: "draft/discard" }), []);

  const completeDraft = useCallback(
    () => dispatch({ type: "draft/complete" }),
    [],
  );

  const value = useMemo<ConfiguratorContextValue>(() => {
    const selections: Selections = state.draft?.selections ?? {};
    const missingStepIds = STEP_IDS.filter((stepId) => !selections[stepId]);

    return {
      ...state,
      createDraft,
      updateMeta,
      setSelection,
      discardDraft,
      completeDraft,
      missingStepIds,
      completedStepCount: STEP_IDS.length - missingStepIds.length,
      totalStepCount: STEP_IDS.length,
      isDraftComplete: state.draft !== null && missingStepIds.length === 0,
    };
  }, [
    state,
    createDraft,
    updateMeta,
    setSelection,
    discardDraft,
    completeDraft,
  ]);

  return (
    <ConfiguratorContext.Provider value={value}>
      {children}
    </ConfiguratorContext.Provider>
  );
}

export function useConfigurator(): ConfiguratorContextValue {
  const context = useContext(ConfiguratorContext);

  if (!context) {
    throw new Error("useConfigurator must be used inside a ConfiguratorProvider");
  }

  return context;
}
