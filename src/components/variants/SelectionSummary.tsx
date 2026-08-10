import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { VariantDefinition } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

/**
 * Live read-out of one component's decision: the single preferred variant, every
 * other acceptable one, and what was ruled out. Purely presentational so the
 * review page and the printable report can reuse it later.
 */
interface SelectionSummaryProps {
  totalVariants: number;
  preferred: VariantDefinition | null;
  acceptable: VariantDefinition[];
  rejected: VariantDefinition[];
  /** Omit to hide the reset control (e.g. in the printable report). */
  onClear?: () => void;
  className?: string;
}

export function SelectionSummary({
  totalVariants,
  preferred,
  acceptable,
  rejected,
  onClear,
  className,
}: SelectionSummaryProps) {
  // Acceptable includes the preferred variant; list the extras separately.
  const alsoAcceptable = acceptable.filter(
    (variant) => variant.id !== preferred?.id,
  );
  const reviewedCount = acceptable.length + rejected.length;
  const hasAnswers = reviewedCount > 0;

  return (
    <div
      className={cn(
        "border-line bg-surface rounded-xl border p-4 shadow-xs",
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
          <Button variant="ghost" size="sm" onClick={onClear}>
            Clear
          </Button>
        ) : null}
      </div>

      <dl className="mt-4 space-y-4 text-sm">
        <div>
          <dt className="text-xs font-medium text-slate-400">Preferred</dt>
          <dd className="mt-1">
            {preferred ? (
              <span className="font-medium text-slate-900">
                {preferred.title}
              </span>
            ) : (
              <span className="text-amber-600">
                {acceptable.length > 0
                  ? "Pick one of your acceptable variants as preferred"
                  : "Not chosen yet"}
              </span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-400">
            Also acceptable ({alsoAcceptable.length})
          </dt>
          <dd className="mt-1.5 flex flex-wrap gap-1">
            {alsoAcceptable.length > 0 ? (
              alsoAcceptable.map((variant) => (
                <Badge key={variant.id} tone="success">
                  {variant.title}
                </Badge>
              ))
            ) : (
              <span className="text-slate-400">None</span>
            )}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-400">
            Rejected ({rejected.length})
          </dt>
          <dd className="mt-1.5 flex flex-wrap gap-1">
            {rejected.length > 0 ? (
              rejected.map((variant) => (
                <Badge key={variant.id}>{variant.title}</Badge>
              ))
            ) : (
              <span className="text-slate-400">None</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
