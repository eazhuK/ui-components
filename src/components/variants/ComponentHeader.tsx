import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { InfoIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

interface ComponentHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  guidance?: string;
  variantCount: number;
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
  const [open, setOpen] = useState(false);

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

      <div className="mt-1 flex items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          {title}
        </h1>

        <div className="relative flex items-center">
          <button
            type="button"
            aria-label={`Tips for ${title}`}
            aria-expanded={open}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            className="flex h-6 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 pl-1.5 pr-2.5 text-xs font-medium text-slate-500 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <InfoIcon className="size-3.5 text-brand-500" />
            Tips
          </button>

          {open && (
            <div
              role="tooltip"
              className="absolute left-full top-1/2 ml-2 z-50 w-80 -translate-y-1/2 rounded-xl border border-slate-200 bg-white p-4 shadow-lg"
            >
              <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 size-3 rotate-45 rounded-sm border-b border-l border-slate-200 bg-white" />
              <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              {guidance && (
                <p className="mt-3 border-l-2 border-brand-300 pl-3 text-sm text-slate-500 leading-relaxed">
                  {guidance}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
