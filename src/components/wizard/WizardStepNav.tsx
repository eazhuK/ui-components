import { NavLink } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { CheckIcon } from "@/components/ui/icons";
import { getGroupedSteps } from "@/features/configurator/steps";
import { useWizardNavigation } from "@/features/configurator/useWizardNavigation";
import { cn } from "@/lib/cn";

/** Wizard-local left sidebar: grouped step list with completion state. */
export function WizardStepNav() {
  const { isStepComplete, completedStepCount, totalStepCount } =
    useWizardNavigation();
  const groups = getGroupedSteps();

  return (
    <nav aria-label="Wizard steps" className="p-4">
      <p className="px-2 pb-3 text-xs font-semibold tracking-wide text-slate-400 uppercase">
        Steps · {completedStepCount}/{totalStepCount}
      </p>

      {groups.map((group) => (
        <div key={group.group} className="mb-4 last:mb-0">
          <p className="px-2 pb-1 text-xs font-medium text-slate-500">
            {group.group}
          </p>
          <ul className="space-y-0.5">
            {group.steps.map((step) => (
              <li key={step.id}>
                <NavLink
                  to={ROUTES.wizardStep(step.id)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm",
                      isActive
                        ? "bg-brand-50 text-brand-700 font-medium"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                    )
                  }
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full border text-[10px]",
                      isStepComplete(step.id)
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-slate-300 text-transparent",
                    )}
                  >
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="truncate">{step.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
