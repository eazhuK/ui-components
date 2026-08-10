import { useParams } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import {
  FIRST_STEP_ID,
  WIZARD_STEPS,
  getStep,
  getStepIndex,
  isStepId,
  type StepId,
} from "@/features/configurator/steps";

/**
 * Derives everything the wizard chrome needs from the URL plus draft state:
 * the progress indicator, step sidebar and bottom navigation all read from here
 * so they can never disagree about where the user is.
 */
export function useWizardNavigation() {
  const { stepId: rawStepId } = useParams<{ stepId: string }>();
  const { draft, completedStepCount, totalStepCount } = useConfigurator();

  const stepId: StepId = isStepId(rawStepId) ? rawStepId : FIRST_STEP_ID;
  const step = getStep(stepId);
  const index = getStepIndex(stepId);

  const isFirstStep = index === 0;
  const isLastStep = index === WIZARD_STEPS.length - 1;

  const previousStep = isFirstStep ? null : WIZARD_STEPS[index - 1];
  const nextStep = isLastStep ? null : WIZARD_STEPS[index + 1];

  const selections = draft?.selections ?? {};

  return {
    step,
    stepId,
    stepNumber: index + 1,
    stepCount: WIZARD_STEPS.length,
    isFirstStep,
    isLastStep,
    /** Where "Back" goes: the previous step, or out of the wizard. */
    backPath: previousStep
      ? ROUTES.wizardStep(previousStep.id)
      : ROUTES.newConfiguration,
    /** Where "Continue" goes: the next step, or on to review. */
    nextPath: nextStep ? ROUTES.wizardStep(nextStep.id) : ROUTES.review,
    nextLabel: nextStep ? "Continue" : "Review selections",
    /** Advancing requires a choice on the current step. */
    canAdvance: Boolean(selections[stepId]),
    isStepComplete: (candidate: StepId) => Boolean(selections[candidate]),
    completedStepCount,
    totalStepCount,
    /** 0–100, based on answered steps rather than position in the flow. */
    progressPercent:
      totalStepCount === 0
        ? 0
        : Math.round((completedStepCount / totalStepCount) * 100),
  };
}
