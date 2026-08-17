import { ReportField } from "@/components/report/ReportSection";
import type { ReportSpec } from "@/features/report/reportSpec";

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
};

/**
 * The document's masthead: who it is for, what it covers, when it was produced,
 * and how complete the underlying configuration was at that moment.
 *
 * The completion figure is printed deliberately — a specification that was signed
 * off at 80% should say so on its first page.
 */
interface ReportCoverProps {
  spec: ReportSpec;
}

export function ReportCover({ spec }: ReportCoverProps) {
  const formattedDate = spec.generatedAt.toLocaleDateString(undefined, DATE_FORMAT);

  return (
    <header className="report-section border-b-2 border-slate-900 pb-6">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-brand-600 text-xs font-semibold tracking-[0.2em] uppercase">
            Client UI Design Specification
          </p>
          <h1 className="mt-2 text-3xl leading-tight font-semibold tracking-tight text-slate-900">
            {spec.projectName || "Untitled project"}
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            {spec.clientName || "Client name not provided"}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Configuration
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            {spec.review.completionPercent}%
          </p>
          <p className="text-xs text-slate-500">
            {spec.review.answeredCount} of {spec.review.totalCount} components
          </p>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-4">
        <ReportField label="Client" value={spec.clientName || "—"} />
        <ReportField label="Project" value={spec.projectName || "—"} />
        <ReportField label="Date" value={formattedDate} />
        <ReportField label="Industry" value={spec.industry || "—"} />
        <ReportField
          label="Contact"
          value={
            spec.contactName || spec.contactEmail ? (
              <span>
                {spec.contactName}
                {spec.contactName && spec.contactEmail ? " · " : null}
                {spec.contactEmail}
              </span>
            ) : (
              "—"
            )
          }
          className="sm:col-span-2"
        />
        <ReportField
          label="Reference"
          value={<span className="font-mono text-xs">{spec.configurationId}</span>}
          className="sm:col-span-2"
        />
      </dl>

      {spec.brief ? (
        <div className="mt-6 border-l-2 border-slate-300 pl-4">
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Project brief
          </p>
          <p className="mt-1 max-w-3xl text-sm whitespace-pre-line text-slate-700">
            {spec.brief}
          </p>
        </div>
      ) : null}
    </header>
  );
}
