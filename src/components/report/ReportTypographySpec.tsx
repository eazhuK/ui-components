import {
  ReportField,
  ReportSection,
  ReportTable,
} from "@/components/report/ReportSection";
import type { ReportSpec } from "@/features/report/reportSpec";
import {
  TYPE_ROLE_IDS,
  TYPE_ROLE_LABELS,
  TYPE_SPECIMEN_COPY,
  typeStyleFor,
} from "@/features/variants/data/typographyPairings";

/**
 * The type system, shown twice: rendered at its real size so the client can see
 * it, and tabulated so a developer can implement it.
 *
 * Specimens use the pairing's own stacks, which are self-contained system stacks
 * — nothing is fetched, so the printed page matches the screen.
 */
interface ReportTypographySpecProps {
  index: string;
  spec: ReportSpec;
}

export function ReportTypographySpec({ index, spec }: ReportTypographySpecProps) {
  const { pairing, isSelected, entries } = spec.typography;

  return (
    <ReportSection
      index={index}
      title="Typography"
      description={pairing.description}
      action={
        isSelected ? (
          <>Selected pairing · {pairing.name}</>
        ) : (
          <span className="text-amber-700">
            No pairing selected — default shown
          </span>
        )
      }
    >
      <dl className="grid gap-4 sm:grid-cols-3">
        <ReportField label="Heading family" value={pairing.headingFamily} />
        <ReportField label="Body family" value={pairing.bodyFamily} />
        <ReportField label="Pairing" value={pairing.name} />
      </dl>

      <div className="mt-5 space-y-3 border-y border-slate-200 py-5">
        {TYPE_ROLE_IDS.map((role) => (
          <div key={role} className="report-row flex items-baseline gap-4">
            <span className="w-24 shrink-0 text-xs text-slate-400">
              {TYPE_ROLE_LABELS[role]}
            </span>
            <span
              className="min-w-0 text-slate-900"
              style={typeStyleFor(pairing, role)}
            >
              {TYPE_SPECIMEN_COPY[role]}
            </span>
          </div>
        ))}
      </div>

      <ReportTable
        headers={["Role", "Family", "Size", "Weight", "Line height", "Tracking"]}
        className="mt-5"
      >
        {entries.map((entry) => (
          <tr key={entry.role} className="report-row">
            <th scope="row" className="py-2 pr-4 font-medium text-slate-900">
              {entry.label}
            </th>
            <td className="py-2 pr-4 text-slate-600">{entry.family}</td>
            <td className="py-2 pr-4 font-mono text-xs text-slate-700">
              {entry.size}
            </td>
            <td className="py-2 pr-4 text-slate-600">{entry.weight}</td>
            <td className="py-2 pr-4 text-slate-600">{entry.lineHeight}</td>
            <td className="py-2 font-mono text-xs text-slate-700">
              {entry.letterSpacing}
              {entry.transform === "Uppercase" ? " · uppercase" : null}
            </td>
          </tr>
        ))}
      </ReportTable>
    </ReportSection>
  );
}
