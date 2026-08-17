import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { ClientDetailsCard } from "@/components/review/ClientDetailsCard";
import { CompletionMeter } from "@/components/review/CompletionMeter";
import { ReviewGroupCard } from "@/components/review/ReviewGroupCard";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useConfig } from "@/features/configurator/ConfigContext";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { useReviewSummary } from "@/features/review/useReviewSummary";

/**
 * Everything the client has decided, in one readable pass before the report is
 * generated: grouped by section, scored for completeness, with the required gaps
 * pulled to the top and an edit route on every row.
 *
 * Reads the configuration store directly — the same state the component pages
 * write — so there is nothing to submit here and nothing that can fall out of
 * sync with the selections themselves.
 */
export default function Review() {
  const navigate = useNavigate();
  const { config } = useConfig();
  // Generating the report is still what marks the legacy wizard draft finished,
  // which is what the dashboard's "Completed" list reads.
  const { draft, completeDraft } = useConfigurator();
  const summary = useReviewSummary();

  const hasProjectName = config.client.projectName.trim().length > 0;

  function handleGenerate() {
    if (draft) completeDraft(config);

    navigate(ROUTES.report);
  }

  return (
    <PageContainer width="wide">
      <PageHeader
        eyebrow="Deliverables"
        title="Review selections"
        description="Confirm every preference, then generate the client specification."
        actions={
          <Button onClick={handleGenerate}>Generate final report</Button>
        }
      />

      <Card>
        <CompletionMeter
          percent={summary.completionPercent}
          answeredCount={summary.answeredCount}
          totalCount={summary.totalCount}
          needsPreferenceCount={summary.needsPreferenceCount}
          requiredAnsweredCount={summary.requiredAnsweredCount}
          requiredTotalCount={summary.requiredTotalCount}
        />

        <div className="border-line mt-5 flex flex-wrap gap-2 border-t pt-4">
          {summary.groups.map((group) => (
            <a
              key={group.id}
              href={`#review-${group.id}`}
              className="border-line hover:border-brand-300 hover:bg-brand-50/50 flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm text-slate-600"
            >
              {group.label}
              <span className="text-xs text-slate-400">
                {group.answeredCount}/{group.totalCount}
              </span>
            </a>
          ))}
        </div>
      </Card>

      {summary.outstandingRequired.length > 0 ? (
        <Card className="border-amber-300 bg-amber-50">
          <CardHeader
            title={`${summary.outstandingRequired.length} required component${
              summary.outstandingRequired.length === 1 ? "" : "s"
            } still unanswered`}
            description="These sections define how every screen looks, so the specification is incomplete without them."
            action={<Badge tone="warning">Action needed</Badge>}
          />
          <ul className="mt-4 flex flex-wrap gap-2">
            {summary.outstandingRequired.map((row) => (
              <li key={row.componentId}>
                <Link
                  to={row.editPath}
                  className={buttonClasses("secondary", "sm")}
                >
                  {row.groupLabel} · {row.title}
                  {row.status === "needs-preference" ? (
                    <span className="text-amber-700">needs a preference</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      ) : (
        <Card className="border-emerald-200 bg-emerald-50">
          <CardHeader
            title="Every required component is decided"
            description="The specification can be generated and handed over."
            action={<Badge tone="success">Ready</Badge>}
          />
        </Card>
      )}

      <ClientDetailsCard />

      {!hasProjectName ? (
        <p className="text-sm text-slate-500">
          Add a client and project name above so the printed report is filed
          under the right project.
        </p>
      ) : null}

      <div className="space-y-6">
        {summary.groups.map((group) => (
          <ReviewGroupCard key={group.id} group={group} />
        ))}
      </div>
    </PageContainer>
  );
}
