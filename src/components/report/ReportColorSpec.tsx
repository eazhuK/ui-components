import {
  ReportSection,
  ReportTable,
} from "@/components/report/ReportSection";
import type { ReportSpec } from "@/features/report/reportSpec";

/**
 * The colour system as a developer needs it: every semantic role with its hex,
 * the tint derived from it, and what it is for — plus the surface set the roles
 * are placed on.
 *
 * Swatches print in colour; the hex beside each one is what survives a
 * black-and-white printer.
 */
interface ReportColorSpecProps {
  index: string;
  spec: ReportSpec;
}

export function ReportColorSpec({ index, spec }: ReportColorSpecProps) {
  const { colors } = spec;

  return (
    <ReportSection
      index={index}
      title="Colour system"
      description={colors.palette.description}
      action={
        colors.isSelected ? (
          <>Selected palette · {colors.palette.name}</>
        ) : (
          <span className="text-amber-700">
            No palette selected — default shown
          </span>
        )
      }
    >
      <ReportTable headers={["Role", "Hex", "Tint", "Usage"]}>
        {colors.entries.map((entry) => (
          <tr key={entry.role} className="report-row align-middle">
            <th scope="row" className="py-2 pr-4 font-medium text-slate-900">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded border border-slate-300"
                  style={{ backgroundColor: entry.hex }}
                />
                {entry.label}
              </span>
            </th>
            <td className="py-2 pr-4 font-mono text-xs text-slate-700">
              {entry.hex}
            </td>
            <td className="py-2 pr-4">
              <span
                className="inline-flex rounded px-2 py-0.5 text-xs font-medium"
                style={{ backgroundColor: entry.soft, color: entry.onSoft }}
              >
                {entry.soft.toUpperCase()}
              </span>
            </td>
            <td className="py-2 text-slate-600">{entry.usage}</td>
          </tr>
        ))}
      </ReportTable>

      <h3 className="mt-6 text-xs font-semibold tracking-wide text-slate-500 uppercase">
        Surfaces and text
      </h3>
      <ReportTable headers={["Token", "Hex", "Usage"]} className="mt-2">
        {colors.surfaces.map((surface) => (
          <tr key={surface.label} className="report-row">
            <th scope="row" className="py-2 pr-4 font-medium text-slate-900">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded border border-slate-300"
                  style={{ backgroundColor: surface.hex }}
                />
                {surface.label}
              </span>
            </th>
            <td className="py-2 pr-4 font-mono text-xs text-slate-700">
              {surface.hex}
            </td>
            <td className="py-2 text-slate-600">{surface.usage}</td>
          </tr>
        ))}
      </ReportTable>
    </ReportSection>
  );
}
