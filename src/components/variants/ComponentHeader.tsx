import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

/**
 * Title block for a component page. Reads its content from the component's data
 * entry, so no page hard-codes its own heading.
 */
interface ComponentHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  guidance?: string;
  variantCount: number;
  /** Shown as "3 of 10 reviewed" so progress within the page is visible. */
  reviewedCount: number;
  className?: string;
}

export function ComponentHeader({
  eyebrow,
  title,
  description,
  guidance,
  variantCount,
  reviewedCount,
  className,
}: ComponentHeaderProps) {
  const isComplete = reviewedCount === variantCount;

  return (
    <header className={cn("min-w-0", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-brand-600 text-xs font-semibold tracking-wide uppercase">
          {eyebrow}
        </p>
        <Badge tone={isComplete ? "success" : "neutral"}>
          {reviewedCount} of {variantCount} reviewed
        </Badge>
      </div>

      <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
        {title}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-500">{description}</p>

      {guidance ? (
        <p className="border-brand-200 mt-4 max-w-2xl border-l-2 pl-3 text-sm text-slate-600">
          {guidance}
        </p>
      ) : null}
    </header>
  );
}
