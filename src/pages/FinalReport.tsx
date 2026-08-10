import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { getOptionLabel } from "@/features/configurator/placeholderOptions";
import { getGroupedSteps } from "@/features/configurator/steps";
import { PROJECT_TYPES } from "@/features/configurator/types";

export default function FinalReport() {
  const navigate = useNavigate();
  const { draft, discardDraft, isDraftComplete } = useConfigurator();
  const groups = getGroupedSteps();

  if (!draft) return null;

  function handleExport() {
    if (!draft) return;

    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${draft.meta.name || "configuration"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleStartNew() {
    discardDraft();
    navigate(ROUTES.newConfiguration);
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Deliverables"
        title="Final report"
        description="A snapshot of the captured design preferences for this project."
        actions={
          <>
            <Button variant="secondary" onClick={handleExport}>
              Export JSON
            </Button>
            <Button onClick={handleStartNew}>Start new</Button>
          </>
        }
      />

      <Card>
        <CardHeader
          title={draft.meta.name || "Untitled configuration"}
          description={draft.meta.description || "No description provided."}
          action={
            <Badge tone={isDraftComplete ? "success" : "warning"}>
              {isDraftComplete ? "Complete" : "Incomplete"}
            </Badge>
          }
        />
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-slate-500">Project type</dt>
            <dd className="mt-0.5 text-sm text-slate-900">
              {PROJECT_TYPES.find((type) => type.value === draft.meta.projectType)
                ?.label ?? draft.meta.projectType}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Platforms</dt>
            <dd className="mt-1 flex flex-wrap gap-1">
              {draft.meta.platforms.map((platform) => (
                <Badge key={platform}>{platform}</Badge>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">Generated</dt>
            <dd className="mt-0.5 text-sm text-slate-900">
              {new Date(draft.updatedAt).toLocaleString()}
            </dd>
          </div>
        </dl>
      </Card>

      {groups.map((group) => (
        <Card key={group.group} padded={false}>
          <CardHeader title={group.group} className="p-5" />
          <dl className="divide-line border-line divide-y border-t">
            {group.steps.map((step) => (
              <div
                key={step.id}
                className="flex items-baseline justify-between gap-4 px-5 py-4"
              >
                <dt className="min-w-0">
                  <span className="text-sm font-medium text-slate-900">
                    {step.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {step.description}
                  </span>
                </dt>
                <dd className="shrink-0 text-sm font-medium text-slate-900">
                  {getOptionLabel(draft.selections[step.id]) ?? (
                    <span className="text-slate-300">Not set</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      ))}

      <p className="text-sm text-slate-500">
        Need a change?{" "}
        <Link
          to={ROUTES.review}
          className="text-brand-600 hover:text-brand-700 font-medium"
        >
          Go back to review
        </Link>
        .
      </p>
    </PageContainer>
  );
}
