import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { STEP_IDS, type StepId } from "@/features/configurator/steps";
import type { ConfigState } from "@/features/configurator/configTypes";
import type {
  Configuration,
  ConfigurationMeta,
  Selections,
} from "@/features/configurator/types";

interface ConfiguratorState {
  /** The configuration currently being edited, if any. */
  draft: Configuration | null;
  /** Explicitly saved configuration snapshots, newest first. */
  savedConfigurations: Configuration[];
}

type Action =
  | { type: "draft/create"; meta: ConfigurationMeta; config: ConfigState }
  | { type: "draft/updateMeta"; meta: Partial<ConfigurationMeta> }
  | { type: "draft/setSelection"; stepId: StepId; optionId: string }
  | { type: "draft/discard" }
  | { type: "draft/save"; config: ConfigState }
  | { type: "draft/complete"; config: ConfigState }
  | { type: "draft/load"; id: string }
  | { type: "saved/delete"; id: string };

const initialState: ConfiguratorState = {
  draft: null,
  savedConfigurations: [],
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
          id: action.config.id,
          meta: action.meta,
          selections: {},
          status: "draft",
          createdAt: now,
          updatedAt: now,
          config: action.config,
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

    case "draft/save": {
      if (!state.draft) return state;

      const saved = touch({ ...state.draft, config: action.config });

      return {
        draft: saved,
        savedConfigurations: [
          saved,
          ...state.savedConfigurations.filter((entry) => entry.id !== saved.id),
        ],
      };
    }

    case "draft/complete": {
      if (!state.draft) return state;

      const finished = touch({
        ...state.draft,
        status: "completed",
        config: action.config,
      });

      return {
        draft: finished,
        savedConfigurations: [
          finished,
          ...state.savedConfigurations.filter((entry) => entry.id !== finished.id),
        ],
      };
    }

    case "draft/load": {
      const saved = state.savedConfigurations.find(
        (entry) => entry.id === action.id,
      );

      return saved ? { ...state, draft: saved } : state;
    }

    case "saved/delete":
      return {
        ...state,
        savedConfigurations: state.savedConfigurations.filter(
          (entry) => entry.id !== action.id,
        ),
      };

    default:
      return state;
  }
}

interface ConfiguratorContextValue extends ConfiguratorState {
  createDraft: (meta: ConfigurationMeta, config: ConfigState) => void;
  updateMeta: (meta: Partial<ConfigurationMeta>) => void;
  setSelection: (stepId: StepId, optionId: string) => void;
  discardDraft: () => void;
  saveDraft: (config: ConfigState) => void;
  completeDraft: (config: ConfigState) => void;
  loadDraft: (id: string) => void;
  deleteSavedConfiguration: (id: string) => void;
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
    (meta: ConfigurationMeta, config: ConfigState) =>
      dispatch({ type: "draft/create", meta, config }),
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

  const saveDraft = useCallback(
    (config: ConfigState) => dispatch({ type: "draft/save", config }),
    [],
  );

  const completeDraft = useCallback(
    (config: ConfigState) => dispatch({ type: "draft/complete", config }),
    [],
  );

  const loadDraft = useCallback(
    (id: string) => dispatch({ type: "draft/load", id }),
    [],
  );

  const deleteSavedConfiguration = useCallback(
    (id: string) => dispatch({ type: "saved/delete", id }),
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
      saveDraft,
      completeDraft,
      loadDraft,
      deleteSavedConfiguration,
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
    saveDraft,
    completeDraft,
    loadDraft,
    deleteSavedConfiguration,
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
