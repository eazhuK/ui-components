import { ReportField, ReportSection } from "@/components/report/ReportSection";
import type { ReportSpec } from "@/features/report/reportSpec";

/**
 * The design direction in one paragraph, distilled from the selections rather
 * than asked for separately — so it can never contradict the pages that follow.
 */
interface ReportDirectionProps {
  index: string;
  spec: ReportSpec;
}

export function ReportDirection({ index, spec }: ReportDirectionProps) {
  const { direction } = spec;

  return (
    <ReportSection
      index={index}
      title="Design direction"
      description="The character the interface is being built to communicate, taken from the client's own selections."
    >
      <p className="max-w-3xl text-sm leading-relaxed text-slate-800">
        {direction.statement}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {direction.qualities.map((quality) => (
          <li
            key={quality}
            className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium tracking-wide text-slate-700 capitalize"
          >
            {quality}
          </li>
        ))}
      </ul>

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <ReportField label="Colour palette" value={direction.paletteName} />
        <ReportField label="Typography" value={direction.pairingName} />
        <ReportField label="Scheme" value={direction.schemeLabel} />
      </dl>
    </ReportSection>
  );
}
