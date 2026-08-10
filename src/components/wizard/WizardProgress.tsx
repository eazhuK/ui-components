import { WIZARD_STEPS } from "@/features/configurator/steps";
import { useWizardNavigation } from "@/features/configurator/useWizardNavigation";
import { cn } from "@/lib/cn";

/** Top progress indicator: segmented on desktop, condensed on small screens. */
export function WizardProgress() {
  const { step, stepNumber, stepCount, stepId, isStepComplete, progressPercent } =
    useWizardNavigation();

  return (
    <div className="border-line bg-surface/90 sticky top-0 z-10 border-b px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">
            Step {stepNumber} of {stepCount}
          </p>
          <p className="truncate text-sm font-semibold text-slate-900">
            {step.title}
          </p>
        </div>
        <p className="shrink-0 text-xs font-medium text-slate-500">
          {progressPercent}% complete
        </p>
      </div>

      <ol className="mt-3 flex gap-1.5" aria-label="Wizard progress">
        {WIZARD_STEPS.map((candidate) => {
          const isCurrent = candidate.id === stepId;
          const isComplete = isStepComplete(candidate.id);

          return (
            <li
              key={candidate.id}
              title={candidate.title}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                isCurrent
                  ? "bg-brand-600"
                  : isComplete
                    ? "bg-brand-300"
                    : "bg-slate-200",
              )}
            >
              <span className="sr-only">
                {candidate.title}
                {isComplete ? " (complete)" : ""}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
