import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { VariantDefinition } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

interface SelectionSummaryProps {
  totalVariants: number;
  preferred: VariantDefinition | null;
  acceptable: VariantDefinition[];
  rejected: VariantDefinition[];
  onClear?: () => void;
  compact?: boolean;
  className?: string;
}

export function SelectionSummary({
  totalVariants,
  preferred,
  acceptable,
  rejected,
  onClear,
  compact = false,
  className,
}: SelectionSummaryProps) {
  const alsoAcceptable = acceptable.filter(
    (variant) => variant.id !== preferred?.id,
  );
  const reviewedCount = acceptable.length + rejected.length;
  const hasAnswers = reviewedCount > 0;

  return (
    <div
      className={cn(
        "border-line bg-surface rounded-xl border shadow-xs flex flex-col",
        compact ? "p-3" : "p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Your decision
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {reviewedCount} of {totalVariants} variants reviewed
          </p>
        </div>
        {onClear && hasAnswers ? (
          <Button variant="ghost" size="sm" onClick={onClear} className={cn(compact && "h-7 px-2 text-xs")}>
            Clear
          </Button>
        ) : null}
      </div>

      <dl className={cn("mt-auto text-sm", compact ? "grid grid-cols-3 gap-2 pt-3" : "space-y-4 pt-4")}>
        <div>
          <dt className="text-xs font-medium text-slate-500">Preferred</dt>
          <dd className="mt-1">
            {preferred ? (
              <span className="font-semibold text-slate-900">
                {preferred.title}
              </span>
            ) : (
              <span className="text-brand-600">Not chosen yet</span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">
            Also acceptable ({alsoAcceptable.length})
          </dt>
          <dd className="mt-1">
            {alsoAcceptable.length > 0 ? (
              <ul className="flex flex-wrap gap-1">
                {alsoAcceptable.map((v) => (
                  <li key={v.id}>
                    <Badge tone="success" className={cn(compact && "px-1.5 py-0.5 text-[10px]")}>{v.title}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-slate-400">None</span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">
            Rejected ({rejected.length})
          </dt>
          <dd className="mt-1">
            {rejected.length > 0 ? (
              <ul className="flex flex-wrap gap-1">
                {rejected.map((v) => (
                  <li key={v.id}>
                    <Badge tone="neutral" className={cn(compact && "px-1.5 py-0.5 text-[10px]")}>{v.title}</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-slate-400">None</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
