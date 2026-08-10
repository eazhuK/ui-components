import { Link, useNavigate } from "react-router-dom";
import { Button, buttonClasses } from "@/components/ui/Button";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { useWizardNavigation } from "@/features/configurator/useWizardNavigation";

/** Sticky bottom navigation for the wizard flow. */
export function WizardFooterNav() {
  const navigate = useNavigate();
  const {
    backPath,
    nextPath,
    nextLabel,
    canAdvance,
    isFirstStep,
    stepNumber,
    stepCount,
  } = useWizardNavigation();

  return (
    <div className="border-line bg-surface/90 sticky bottom-0 z-10 flex items-center justify-between gap-4 border-t px-4 py-3 backdrop-blur sm:px-6">
      <Link to={backPath} className={buttonClasses("secondary", "md")}>
        <ChevronLeftIcon className="size-4" />
        {isFirstStep ? "Configuration details" : "Back"}
      </Link>

      <div className="flex items-center gap-3">
        <p className="hidden text-xs text-slate-500 sm:block">
          {canAdvance
            ? `Step ${stepNumber} of ${stepCount}`
            : "Choose an option to continue"}
        </p>
        <Button disabled={!canAdvance} onClick={() => navigate(nextPath)}>
          {nextLabel}
          <ChevronRightIcon className="size-4" />
        </Button>
      </div>
    </div>
  );
}
