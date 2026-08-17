import { cn } from "@/lib/cn";

/**
 * Configuration completion, as one number and one bar.
 *
 * The bar is the honest measure — components with a preferred variant over every
 * component in the catalogue — so it cannot read 100% while a decision is still
 * open. Required work outstanding is surfaced separately, since a project can be
 * 80% complete and still be missing something that blocks the handover.
 */
interface CompletionMeterProps {
  percent: number;
  answeredCount: number;
  totalCount: number;
  needsPreferenceCount: number;
  requiredAnsweredCount: number;
  requiredTotalCount: number;
  className?: string;
}

export function CompletionMeter({
  percent,
  answeredCount,
  totalCount,
  needsPreferenceCount,
  requiredAnsweredCount,
  requiredTotalCount,
  className,
}: CompletionMeterProps) {
  const isComplete = percent === 100;

  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Configuration complete
          </p>
          <p className="mt-1 flex items-baseline gap-2">
            <span
              className={cn(
                "text-3xl font-semibold tracking-tight",
                isComplete ? "text-emerald-600" : "text-slate-900",
              )}
            >
              {percent}%
            </span>
            <span className="text-sm text-slate-500">
              {answeredCount} of {totalCount} components decided
            </span>
          </p>
        </div>
        <dl className="hidden gap-6 text-right sm:flex">
          <div>
            <dt className="text-xs text-slate-400">Required decided</dt>
            <dd className="text-sm font-medium text-slate-900">
              {requiredAnsweredCount}/{requiredTotalCount}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Awaiting a preference</dt>
            <dd
              className={cn(
                "text-sm font-medium",
                needsPreferenceCount > 0 ? "text-amber-600" : "text-slate-900",
              )}
            >
              {needsPreferenceCount}
            </dd>
          </div>
        </dl>
      </div>

      <div
        role="progressbar"
        aria-label="Configuration completion"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-300",
            isComplete ? "bg-emerald-500" : "bg-brand-600",
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
