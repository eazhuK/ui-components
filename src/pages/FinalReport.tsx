import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { ReportDocument } from "@/components/report/ReportDocument";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { useConfig } from "@/features/configurator/ConfigContext";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import {
  buildConfigurationExport,
  downloadJson,
  exportFileName,
} from "@/features/report/configurationExport";
import { buildReportSpec } from "@/features/report/reportSpec";
import { useReviewSummary } from "@/features/review/useReviewSummary";

/**
 * The deliverable: a printable Client UI Design Specification, plus the three
 * things anyone does with one — print it, export the configuration behind it, or
 * start over.
 *
 * The document itself is assembled by `buildReportSpec`; this page only owns the
 * actions and the on-screen framing that the print stylesheet strips away.
 */
export default function FinalReport() {
  const navigate = useNavigate();
  const { config, resetConfig } = useConfig();
  // The legacy draft still drives the dashboard and the sidebar, so starting
  // over has to clear it too or the two stores disagree about what is in flight.
  const { discardDraft } = useConfigurator();
  const summary = useReviewSummary();

  // Stamped once per visit: a report reprinted twice in a session is the same
  // document, and a re-render must never change its date.
  const [generatedAt] = useState(() => new Date());

  const spec = useMemo(
    () => buildReportSpec(config, summary, generatedAt),
    [config, summary, generatedAt],
  );

  function handlePrint() {
    window.print();
  }

  function handleExport() {
    downloadJson(
      exportFileName(spec),
      buildConfigurationExport(config, summary, spec),
    );
  }

  function handleStartNew() {
    const isConfirmed = window.confirm(
      "Start a new configuration? The current selections, comments and client details will be cleared. Export the configuration JSON first if you want to keep them.",
    );

    if (!isConfirmed) return;

    resetConfig();
    discardDraft();
    navigate(ROUTES.newConfiguration);
  }

  return (
    <PageContainer
      width="wide"
      className="print:max-w-none print:space-y-0 print:p-0"
    >
      <div className="print:hidden">
        <PageHeader
          eyebrow="Deliverables"
          title="Final report"
          description="The client-facing specification. Print it as an A4 document, or export the configuration behind it."
          actions={
            <>
              <Button variant="secondary" onClick={handleStartNew}>
                Start new configuration
              </Button>
              <Button variant="secondary" onClick={handleExport}>
                Export configuration JSON
              </Button>
              <Button onClick={handlePrint}>Print report</Button>
            </>
          }
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Badge tone={summary.isComplete ? "success" : "warning"}>
            {summary.completionPercent}% configured
          </Badge>
          {summary.outstandingRequired.length > 0 ? (
            <span className="text-sm text-amber-700">
              {summary.outstandingRequired.length} required component
              {summary.outstandingRequired.length === 1 ? "" : "s"} undecided —
              the report will say so in print.
            </span>
          ) : (
            <span className="text-sm text-slate-500">
              Every required component is decided.
            </span>
          )}
          <Link
            to={ROUTES.review}
            className={buttonClasses("ghost", "sm", "ml-auto")}
          >
            Back to review
          </Link>
        </div>
      </div>

      <ReportDocument spec={spec} />
    </PageContainer>
  );
}
