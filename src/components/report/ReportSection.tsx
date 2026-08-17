import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A numbered section of the printed specification.
 *
 * `report-section` is the one hook the print stylesheet needs: it keeps a
 * section from being split across an A4 page when it can fit whole. Screen
 * styling is deliberately close to the print styling so what the user reviews on
 * screen is what comes out of the printer.
 */
interface ReportSectionProps {
  /** Printed beside the heading, e.g. "03". */
  index: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function ReportSection({
  index,
  title,
  description,
  action,
  children,
  className,
}: ReportSectionProps) {
  return (
    <section className={cn("report-section", className)}>
      <div className="flex items-baseline justify-between gap-4 border-b border-slate-300 pb-2">
        <h2 className="flex items-baseline gap-3 text-base font-semibold tracking-tight text-slate-900">
          <span className="text-brand-600 text-xs font-semibold tracking-widest">
            {index}
          </span>
          {title}
        </h2>
        {action ? <div className="shrink-0 text-xs text-slate-500">{action}</div> : null}
      </div>

      {description ? (
        <p className="mt-2 max-w-3xl text-sm text-slate-600">{description}</p>
      ) : null}

      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Shared table shell — every spec table in the report prints identically. */
export function ReportTable({
  headers,
  children,
  className,
}: {
  headers: string[];
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-300">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="py-2 pr-4 text-xs font-semibold tracking-wide text-slate-500 uppercase"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">{children}</tbody>
      </table>
    </div>
  );
}

/** Label/value pair used across the cover and the token sections. */
export function ReportField({
  label,
  value,
  className,
}: {
  label: string;
  value: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-slate-900">{value}</dd>
    </div>
  );
}
