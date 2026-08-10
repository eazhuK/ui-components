import { Link } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { Badge } from "@/components/ui/Badge";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { getOptionLabel } from "@/features/configurator/placeholderOptions";
import { WIZARD_STEPS } from "@/features/configurator/steps";
import { PROJECT_TYPES } from "@/features/configurator/types";
import { cn } from "@/lib/cn";

/** Right-hand running summary of everything chosen so far. */
export function WizardSummary({ className }: { className?: string }) {
  const { draft, completedStepCount, totalStepCount } = useConfigurator();

  if (!draft) return null;

  const projectType =
    PROJECT_TYPES.find((type) => type.value === draft.meta.projectType)?.label ??
    draft.meta.projectType;

  return (
    <div className={cn("p-4", className)}>
      <div className="border-line bg-surface rounded-xl border p-4">
        <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
          Configuration
        </p>
        <p className="mt-1 truncate text-sm font-semibold text-slate-900">
          {draft.meta.name || "Untitled configuration"}
        </p>
        <p className="mt-1 text-xs text-slate-500">{projectType}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {draft.meta.platforms.map((platform) => (
            <Badge key={platform}>{platform}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline justify-between px-1">
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Selections
          </p>
          <p className="text-xs text-slate-500">
            {completedStepCount}/{totalStepCount}
          </p>
        </div>

        <ul className="mt-2 space-y-1">
          {WIZARD_STEPS.map((step) => {
            const value = getOptionLabel(draft.selections[step.id]);

            return (
              <li
                key={step.id}
                className="flex items-baseline justify-between gap-3 rounded-lg px-1 py-1.5 text-sm"
              >
                <span className="truncate text-slate-500">{step.label}</span>
                {value ? (
                  <span className="shrink-0 font-medium text-slate-900">
                    {value}
                  </span>
                ) : (
                  <span className="shrink-0 text-slate-300">Not set</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <Link
        to={ROUTES.review}
        className="text-brand-600 hover:text-brand-700 mt-4 inline-block px-1 text-sm font-medium"
      >
        Jump to review →
      </Link>
    </div>
  );
}
