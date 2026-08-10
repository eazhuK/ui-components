/**
 * The wizard step registry. Steps are data, not routes hand-written one by one:
 * the sidebar, progress indicator, review page and bottom navigation are all
 * derived from this array, so adding a step is a one-line change here.
 */
export const WIZARD_STEPS = [
  {
    id: "brand",
    label: "Brand",
    title: "Brand & Identity",
    description:
      "Set the overall personality the interface should communicate.",
    group: "Foundations",
  },
  {
    id: "color",
    label: "Color",
    title: "Color System",
    description: "Choose how color is distributed across the interface.",
    group: "Foundations",
  },
  {
    id: "typography",
    label: "Typography",
    title: "Typography",
    description: "Define type personality, scale and reading rhythm.",
    group: "Foundations",
  },
  {
    id: "layout",
    label: "Layout",
    title: "Layout & Spacing",
    description: "Decide how dense or generous the layout should feel.",
    group: "Structure",
  },
  {
    id: "components",
    label: "Components",
    title: "Component Style",
    description: "Set the shared shape, depth and border language.",
    group: "Structure",
  },
  {
    id: "motion",
    label: "Motion",
    title: "Motion & Interaction",
    description: "Choose how much movement the interface should use.",
    group: "Experience",
  },
  {
    id: "accessibility",
    label: "Accessibility",
    title: "Accessibility",
    description: "Set the accessibility bar the design has to meet.",
    group: "Experience",
  },
] as const;

export type WizardStep = (typeof WIZARD_STEPS)[number];
export type StepId = WizardStep["id"];
export type StepGroup = WizardStep["group"];

export const STEP_IDS = WIZARD_STEPS.map((step) => step.id) as StepId[];

export const FIRST_STEP_ID: StepId = WIZARD_STEPS[0].id;

export function isStepId(value: string | undefined): value is StepId {
  return value !== undefined && STEP_IDS.includes(value as StepId);
}

export function getStep(stepId: StepId): WizardStep {
  const step = WIZARD_STEPS.find((candidate) => candidate.id === stepId);

  if (!step) {
    throw new Error(`Unknown wizard step: ${stepId}`);
  }

  return step;
}

export function getStepIndex(stepId: StepId): number {
  return STEP_IDS.indexOf(stepId);
}

/** Steps bucketed by group, preserving registry order. Used by the sidebar. */
export function getGroupedSteps(): Array<{
  group: StepGroup;
  steps: WizardStep[];
}> {
  const groups: Array<{ group: StepGroup; steps: WizardStep[] }> = [];

  for (const step of WIZARD_STEPS) {
    const existing = groups.find((entry) => entry.group === step.group);

    if (existing) {
      existing.steps.push(step);
    } else {
      groups.push({ group: step.group, steps: [step] });
    }
  }

  return groups;
}
