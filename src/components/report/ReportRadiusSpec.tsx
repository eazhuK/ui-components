import { ReportSection } from "@/components/report/ReportSection";
import type { ReportSpec } from "@/features/report/reportSpec";

/**
 * Corner radius, with each step drawn at the radius it specifies — the fastest
 * way for a client to confirm the shape language is what they agreed to.
 */
interface ReportRadiusSpecProps {
  index: string;
  spec: ReportSpec;
}

export function ReportRadiusSpec({ index, spec }: ReportRadiusSpecProps) {
  const { steps, label, description } = spec.radius.spec;

  return (
    <ReportSection
      index={index}
      title="Corner radius"
      description={description}
      action={<>Shape language · {label}</>}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.name}
            className="report-row flex items-center gap-3 border border-slate-200 p-3"
            style={{ borderRadius: Math.min(step.px, 12) }}
          >
            <span
              aria-hidden="true"
              className="bg-brand-100 border-brand-300 size-12 shrink-0 border"
              style={{ borderRadius: step.value }}
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900">{step.name}</p>
              <p className="font-mono text-xs text-slate-700">{step.value}</p>
              <p className="mt-0.5 text-xs text-slate-500">{step.usage}</p>
            </div>
          </div>
        ))}
      </div>
    </ReportSection>
  );
}
