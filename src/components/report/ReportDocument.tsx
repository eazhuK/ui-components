import { ReportColorSpec } from "@/components/report/ReportColorSpec";
import { ReportComments } from "@/components/report/ReportComments";
import { ReportComponentChoices } from "@/components/report/ReportComponentChoices";
import { ReportCover } from "@/components/report/ReportCover";
import { ReportDirection } from "@/components/report/ReportDirection";
import { ReportRadiusSpec } from "@/components/report/ReportRadiusSpec";
import { ReportSpacingSpec } from "@/components/report/ReportSpacingSpec";
import { ReportTypographySpec } from "@/components/report/ReportTypographySpec";
import type { ReportSpec } from "@/features/report/reportSpec";

/**
 * The printable Client UI Design Specification.
 *
 * One A4 page width on screen (`report-document`), so what the user reviews is
 * the document that comes out of the printer; the print stylesheet then strips
 * the app chrome and lets the sections flow across pages. Presentation only —
 * every value is resolved in `buildReportSpec`.
 */
interface ReportDocumentProps {
  spec: ReportSpec;
}

/** Foundation sections are fixed; component sections are numbered after them. */
const FOUNDATION_SECTION_COUNT = 5;

export function ReportDocument({ spec }: ReportDocumentProps) {
  const componentStartIndex = FOUNDATION_SECTION_COUNT + 1;
  const commentsIndex = componentStartIndex + spec.review.groups.length;

  return (
    <article className="report-document border-line bg-surface mx-auto w-full space-y-8 rounded-xl border p-8 shadow-xs sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
      <ReportCover spec={spec} />

      {spec.review.outstandingRequired.length > 0 ? (
        <p className="report-section border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <span className="font-medium">Issued while incomplete.</span>{" "}
          {spec.review.outstandingRequired.length} required component
          {spec.review.outstandingRequired.length === 1 ? " is" : "s are"} still
          undecided:{" "}
          {spec.review.outstandingRequired
            .map((row) => `${row.groupLabel} · ${row.title}`)
            .join("; ")}
          .
        </p>
      ) : null}

      <ReportDirection index="01" spec={spec} />
      <ReportColorSpec index="02" spec={spec} />
      <ReportTypographySpec index="03" spec={spec} />
      <ReportSpacingSpec index="04" spec={spec} />
      <ReportRadiusSpec index="05" spec={spec} />

      <div className="report-page-break space-y-8">
        <ReportComponentChoices
          startIndex={componentStartIndex}
          groups={spec.review.groups}
        />
      </div>

      <ReportComments
        index={String(commentsIndex).padStart(2, "0")}
        comments={spec.comments}
      />

      <footer className="report-section border-t border-slate-300 pt-4 text-xs text-slate-500">
        <p>
          Client UI Design Specification ·{" "}
          {spec.projectName || "Untitled project"} ·{" "}
          {spec.clientName || "Client not named"}
        </p>
        <p className="mt-1">
          Generated {spec.generatedAt.toLocaleString()} from configuration{" "}
          <span className="font-mono">{spec.configurationId}</span>. Preferred
          variants are binding; acceptable variants may be substituted during
          implementation without further sign-off.
        </p>
      </footer>
    </article>
  );
}
