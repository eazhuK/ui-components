import {
  ReportSection,
  ReportTable,
} from "@/components/report/ReportSection";
import type {
  ComponentReviewRow,
  ReviewGroupSummary,
} from "@/features/review/reviewSummary";

/**
 * The component decisions, section by section, in the same six groups the client
 * reviewed them in.
 *
 * Sections with nothing in the catalogue still print a line: silence in a
 * specification reads as an oversight, so the document says explicitly that the
 * group was not part of this configuration.
 */
interface ReportComponentChoicesProps {
  /** First section number; each group gets the next one. */
  startIndex: number;
  groups: ReviewGroupSummary[];
}

export function ReportComponentChoices({
  startIndex,
  groups,
}: ReportComponentChoicesProps) {
  return (
    <>
      {groups.map((group, offset) => (
        <ReportSection
          key={group.id}
          index={String(startIndex + offset).padStart(2, "0")}
          title={group.label}
          description={group.description}
          action={
            group.totalCount > 0 ? (
              <>
                {group.answeredCount}/{group.totalCount} decided
                {group.required ? " · required" : " · optional"}
              </>
            ) : (
              <>Not part of this configuration</>
            )
          }
        >
          {group.totalCount === 0 ? (
            <p className="text-sm text-slate-500">
              No {group.label.toLowerCase()} components were configured for this
              project.
            </p>
          ) : (
            <ReportTable
              headers={["Component", "Preferred variant", "Also acceptable", "Client notes"]}
            >
              {group.rows.map((row) => (
                <ChoiceRow key={row.componentId} row={row} />
              ))}
            </ReportTable>
          )}
        </ReportSection>
      ))}
    </>
  );
}

function ChoiceRow({ row }: { row: ComponentReviewRow }) {
  return (
    <tr className="report-row align-top">
      <th scope="row" className="w-40 py-2 pr-4 font-medium text-slate-900">
        {row.title}
        {row.rejected.length > 0 ? (
          <span className="mt-0.5 block text-xs font-normal text-slate-400">
            Ruled out: {row.rejected.map((variant) => variant.title).join(", ")}
          </span>
        ) : null}
      </th>
      <td className="w-40 py-2 pr-4">
        {row.preferred ? (
          <span className="font-medium text-slate-900">{row.preferred.title}</span>
        ) : (
          <span className="text-amber-700">
            {row.status === "needs-preference"
              ? "Shortlisted, not decided"
              : "Not selected"}
          </span>
        )}
      </td>
      <td className="py-2 pr-4 text-slate-600">
        {row.acceptable.length > 0
          ? row.acceptable.map((variant) => variant.title).join(", ")
          : "—"}
      </td>
      <td className="py-2 whitespace-pre-line text-slate-600">
        {row.comments.trim() || "—"}
      </td>
    </tr>
  );
}
