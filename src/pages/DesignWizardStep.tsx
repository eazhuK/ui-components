import { Navigate, useParams } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { Card } from "@/components/ui/Card";
import { CheckIcon } from "@/components/ui/icons";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { PLACEHOLDER_OPTIONS } from "@/features/configurator/placeholderOptions";
import { FIRST_STEP_ID, isStepId } from "@/features/configurator/steps";
import { useWizardNavigation } from "@/features/configurator/useWizardNavigation";
import { cn } from "@/lib/cn";

/**
 * A single wizard step. Real design options are not built yet, so each step
 * renders the shared placeholder presets — enough to exercise selection state,
 * the running summary and step completion.
 */
export default function DesignWizardStep() {
  const { stepId: rawStepId } = useParams<{ stepId: string }>();
  const { draft, setSelection } = useConfigurator();
  const { step, stepId, stepNumber, stepCount } = useWizardNavigation();

  if (!isStepId(rawStepId)) {
    return <Navigate to={ROUTES.wizardStep(FIRST_STEP_ID)} replace />;
  }

  const selected = draft?.selections[stepId];

  return (
    <div className="mx-auto max-w-3xl">
      <header>
        <p className="text-brand-600 text-xs font-semibold tracking-wide uppercase">
          {step.group} · Step {stepNumber} of {stepCount}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          {step.title}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{step.description}</p>
      </header>

      <div
        role="radiogroup"
        aria-label={`${step.title} options`}
        className="mt-6 grid gap-3 sm:grid-cols-3"
      >
        {PLACEHOLDER_OPTIONS.map((option) => {
          const isSelected = selected === option.id;

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelection(stepId, option.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                isSelected
                  ? "border-brand-500 bg-brand-50/60 ring-brand-500/20 ring-2"
                  : "border-line bg-surface hover:border-slate-300 hover:bg-slate-50",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-900">
                  {option.label}
                </span>
                {isSelected ? (
                  <span className="bg-brand-600 grid size-5 place-items-center rounded-full text-white">
                    <CheckIcon className="size-3" />
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-slate-500">{option.hint}</p>
              <div
                aria-hidden="true"
                className="mt-4 space-y-1.5 opacity-60"
              >
                <div className="h-2 w-full rounded-full bg-slate-200" />
                <div className="h-2 w-3/4 rounded-full bg-slate-200" />
                <div className="h-2 w-1/2 rounded-full bg-slate-200" />
              </div>
            </button>
          );
        })}
      </div>

      <Card className="mt-6 border-dashed bg-transparent shadow-none">
        <p className="text-sm font-medium text-slate-700">
          Option catalogue pending
        </p>
        <p className="mt-1 text-sm text-slate-500">
          This step is wired to the shared placeholder presets. The real
          side-by-side design variants for <strong>{step.title}</strong> will
          replace them without any change to routing, layout or state.
        </p>
      </Card>
    </div>
  );
}
