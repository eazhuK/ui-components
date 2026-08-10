import { Outlet } from "react-router-dom";
import { WizardFooterNav } from "@/components/wizard/WizardFooterNav";
import { WizardProgress } from "@/components/wizard/WizardProgress";
import { WizardStepNav } from "@/components/wizard/WizardStepNav";
import { WizardSummary } from "@/components/wizard/WizardSummary";

/**
 * Wizard chrome, rendered inside the AppShell scroll region:
 *
 *   ┌──────────────── top progress ────────────────┐
 *   │ step nav │        step content       │ summary│
 *   └──────────────── sticky bottom nav ───────────┘
 *
 * Columns collapse progressively: the summary folds into the content column
 * below `xl`, and the step nav is replaced by the progress bar below `lg`.
 */
export function WizardLayout() {
  return (
    <div className="flex min-h-full flex-col">
      <WizardProgress />

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)_20rem]">
        <aside className="border-line hidden border-r lg:block">
          {/* `top-20` clears the sticky progress bar above. */}
          <div className="sticky top-20">
            <WizardStepNav />
          </div>
        </aside>

        <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
          <details className="border-line bg-surface mb-6 rounded-xl border xl:hidden">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-slate-700">
              Selection summary
            </summary>
            <WizardSummary className="border-line border-t" />
          </details>

          <Outlet />
        </main>

        <aside className="border-line hidden border-l xl:block">
          <div className="sticky top-20">
            <WizardSummary />
          </div>
        </aside>
      </div>

      <WizardFooterNav />
    </div>
  );
}
