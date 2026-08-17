import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import {
  STEP_IDS,
  WIZARD_STEPS,
  getStep,
  type StepId,
  type WizardStep,
} from "@/features/configurator/steps";
import type { GlobalSettingUpdate } from "@/features/configurator/configActions";
import { configReducer } from "@/features/configurator/configReducer";
import {
  createComponentSelection,
  createInitialConfigState,
  type ClientInfo,
  type ComponentSelection,
  type ConfigState,
  type VariantChoice,
} from "@/features/configurator/configTypes";

interface ConfigContextValue {
  config: ConfigState;

  setClient: (client: Partial<ClientInfo>) => void;
  selectComponent: (componentId: string) => void;
  deselectComponent: (componentId: string) => void;
  /** Toggles a variant in or out of the acceptable set. */
  selectVariant: (componentId: string, variantId: string) => void;
  setPreferredVariant: (componentId: string, variantId: string | null) => void;
  /**
   * Assigns one variant's verdict outright — what the variant cards use, since a
   * Preferred / Acceptable / Reject control sets a state rather than toggling it.
   */
  setVariantChoice: (
    componentId: string,
    variantId: string,
    choice: VariantChoice,
  ) => void;
  setComponentComment: (componentId: string, comment: string) => void;
  setStepComment: (stepId: StepId, comment: string) => void;
  setGlobalSetting: (update: GlobalSettingUpdate) => void;
  nextStep: () => void;
  previousStep: () => void;
  /** Replaces the active configuration with an in-memory saved snapshot. */
  loadConfig: (config: ConfigState) => void;
  resetConfig: () => void;

  /** Always returns a selection, blank if the component has not been answered. */
  getComponentSelection: (componentId: string) => ComponentSelection;
  isComponentSelected: (componentId: string) => boolean;
  /** In-scope components only, in the order the user added them. */
  selectedComponents: ComponentSelection[];
  /** In-scope components that have a preferred variant chosen. */
  decidedComponentCount: number;
  currentStep: WizardStep;
  currentStepId: StepId;
  isFirstStep: boolean;
  isLastStep: boolean;
  totalStepCount: number;
  /** 0–100, based on steps visited rather than position in the flow. */
  progressPercent: number;
}

const ConfigContext = createContext<ConfigContextValue | null>(null);

/**
 * Owns the configuration the client is building: who it is for, which components
 * are in scope, the global design preferences, per-component variant choices,
 * comments and wizard progress.
 *
 * State lives only in React memory. Saved project snapshots are managed by
 * `ConfiguratorProvider`; refreshing the browser intentionally starts clean.
 */
export function ConfigProvider({ children }: { children: ReactNode }) {
  const [config, dispatch] = useReducer(
    configReducer,
    undefined,
    createInitialConfigState,
  );

  const setClient = useCallback(
    (client: Partial<ClientInfo>) => dispatch({ type: "SET_CLIENT", client }),
    [],
  );

  const selectComponent = useCallback(
    (componentId: string) => dispatch({ type: "SELECT_COMPONENT", componentId }),
    [],
  );

  const deselectComponent = useCallback(
    (componentId: string) =>
      dispatch({ type: "DESELECT_COMPONENT", componentId }),
    [],
  );

  const selectVariant = useCallback(
    (componentId: string, variantId: string) =>
      dispatch({ type: "SELECT_VARIANT", componentId, variantId }),
    [],
  );

  const setPreferredVariant = useCallback(
    (componentId: string, variantId: string | null) =>
      dispatch({ type: "SET_PREFERRED_VARIANT", componentId, variantId }),
    [],
  );

  const setVariantChoice = useCallback(
    (componentId: string, variantId: string, choice: VariantChoice) =>
      dispatch({ type: "SET_VARIANT_CHOICE", componentId, variantId, choice }),
    [],
  );

  const setComponentComment = useCallback(
    (componentId: string, comment: string) =>
      dispatch({ type: "SET_COMMENT", scope: "component", componentId, comment }),
    [],
  );

  const setStepComment = useCallback(
    (stepId: StepId, comment: string) =>
      dispatch({ type: "SET_COMMENT", scope: "step", stepId, comment }),
    [],
  );

  const setGlobalSetting = useCallback(
    (update: GlobalSettingUpdate) =>
      dispatch({ type: "SET_GLOBAL_SETTING", ...update }),
    [],
  );

  const nextStep = useCallback(() => dispatch({ type: "NEXT_STEP" }), []);

  const previousStep = useCallback(
    () => dispatch({ type: "PREVIOUS_STEP" }),
    [],
  );

  const loadConfig = useCallback(
    (nextConfig: ConfigState) =>
      dispatch({ type: "LOAD_CONFIG", config: nextConfig }),
    [],
  );

  const resetConfig = useCallback(() => dispatch({ type: "RESET_CONFIG" }), []);

  const value = useMemo<ConfigContextValue>(() => {
    const { currentStepIndex, visitedStepIds } = config.progress;
    const currentStepId = STEP_IDS[currentStepIndex] ?? STEP_IDS[0];

    const getComponentSelection = (componentId: string): ComponentSelection =>
      config.componentSelections[componentId] ??
      createComponentSelection(componentId);

    const selectedComponents = config.selectedComponentIds.map(
      getComponentSelection,
    );

    return {
      config,

      setClient,
      selectComponent,
      deselectComponent,
      selectVariant,
      setPreferredVariant,
      setVariantChoice,
      setComponentComment,
      setStepComment,
      setGlobalSetting,
      nextStep,
      previousStep,
      loadConfig,
      resetConfig,

      getComponentSelection,
      isComponentSelected: (componentId: string) =>
        config.selectedComponentIds.includes(componentId),
      selectedComponents,
      decidedComponentCount: selectedComponents.filter(
        (selection) => selection.preferredVariant !== null,
      ).length,
      currentStep: getStep(currentStepId),
      currentStepId,
      isFirstStep: currentStepIndex === 0,
      isLastStep: currentStepIndex === WIZARD_STEPS.length - 1,
      totalStepCount: WIZARD_STEPS.length,
      progressPercent: Math.round(
        (visitedStepIds.length / WIZARD_STEPS.length) * 100,
      ),
    };
  }, [
    config,
    setClient,
    selectComponent,
    deselectComponent,
    selectVariant,
    setPreferredVariant,
    setVariantChoice,
    setComponentComment,
    setStepComment,
    setGlobalSetting,
    nextStep,
    previousStep,
    loadConfig,
    resetConfig,
  ]);

  return (
    <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
  );
}

export function useConfig(): ConfigContextValue {
  const context = useContext(ConfigContext);

  if (!context) {
    throw new Error("useConfig must be used inside a ConfigProvider");
  }

  return context;
}
