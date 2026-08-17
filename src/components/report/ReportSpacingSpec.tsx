import {
  ReportField,
  ReportSection,
  ReportTable,
} from "@/components/report/ReportSection";
import type { ReportSpec } from "@/features/report/reportSpec";

/**
 * Spacing, printed as the scale to implement rather than as the adjective the
 * client chose. The bar beside each step is drawn at its real width, so the
 * rhythm is legible without reading the numbers.
 */
interface ReportSpacingSpecProps {
  index: string;
  spec: ReportSpec;
}

export function ReportSpacingSpec({ index, spec }: ReportSpacingSpecProps) {
  const { spacing, motion } = spec;

  return (
    <ReportSection
      index={index}
      title="Spacing & layout"
      description={spacing.spec.description}
      action={<>Density · {spacing.densityLabel}</>}
    >
      <dl className="grid gap-4 sm:grid-cols-4">
        <ReportField label="Base unit" value={spacing.spec.baseUnit} />
        <ReportField label="Content width" value={spacing.contentWidth} />
        <ReportField label="Border width" value={spacing.borderWidth} />
        <ReportField label="Elevation" value={spacing.shadow} />
      </dl>

      <ReportTable headers={["Step", "Value", "Scale", "Usage"]} className="mt-5">
        {spacing.spec.steps.map((step) => (
          <tr key={step.name} className="report-row">
            <th scope="row" className="py-2 pr-4 font-medium text-slate-900">
              {step.name}
            </th>
            <td className="py-2 pr-4 font-mono text-xs text-slate-700">
              {step.value}
            </td>
            <td className="w-32 py-2 pr-4">
              <span
                aria-hidden="true"
                className="bg-brand-500 block h-2 rounded-sm"
                style={{ width: step.value }}
              />
            </td>
            <td className="py-2 text-slate-600">{step.usage}</td>
          </tr>
        ))}
      </ReportTable>

      <h3 className="mt-6 text-xs font-semibold tracking-wide text-slate-500 uppercase">
        Motion
      </h3>
      <dl className="mt-2 grid gap-4 sm:grid-cols-3">
        <ReportField label="Intensity" value={motion.intensity} />
        <ReportField label="Duration" value={motion.speed} />
        <ReportField label="Accessibility" value={motion.reducedMotion} />
      </dl>
    </ReportSection>
  );
}
