import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { getOptionLabel } from "@/features/configurator/placeholderOptions";
import { WIZARD_STEPS, getStep } from "@/features/configurator/steps";
import { PROJECT_TYPES } from "@/features/configurator/types";

export default function Review() {
  const navigate = useNavigate();
  const {
    draft,
    completeDraft,
    missingStepIds,
    isDraftComplete,
    completedStepCount,
    totalStepCount,
  } = useConfigurator();

  // The route guard guarantees a draft; this keeps the component total.
  if (!draft) return null;

  function handleGenerate() {
    completeDraft();
    navigate(ROUTES.report);
  }

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Deliverables"
        title="Review selections"
        description="Confirm every preference before generating the final report."
        actions={
          <Button onClick={handleGenerate} disabled={!isDraftComplete}>
            Generate final report
          </Button>
        }
      />

      <Card>
        <CardHeader
          title={draft.meta.name || "Untitled configuration"}
          description={draft.meta.description || "No description provided."}
          action={
            <Badge tone={isDraftComplete ? "success" : "warning"}>
              {completedStepCount}/{totalStepCount} answered
            </Badge>
          }
        />
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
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
        </dl>
      </Card>

      {missingStepIds.length > 0 ? (
        <Card className="border-amber-200 bg-amber-50">
          <p className="text-sm font-medium text-amber-900">
            {missingStepIds.length} step
            {missingStepIds.length === 1 ? "" : "s"} still need a selection
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {missingStepIds.map((stepId) => (
              <li key={stepId}>
                <Link
                  to={ROUTES.wizardStep(stepId)}
                  className={buttonClasses("secondary", "sm")}
                >
                  {getStep(stepId).label}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <Card padded={false}>
        <CardHeader
          title="Preferences"
          description="Jump back into any step to change an answer."
          className="p-5"
        />
        <ul className="divide-line divide-y border-t border-line">
          {WIZARD_STEPS.map((step) => {
            const value = getOptionLabel(draft.selections[step.id]);

            return (
              <li
                key={step.id}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{step.group}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {value ? (
                    <span className="text-sm font-medium text-slate-900">
                      {value}
                    </span>
                  ) : (
                    <Badge tone="warning">Not set</Badge>
                  )}
                  <Link
                    to={ROUTES.wizardStep(step.id)}
                    className={buttonClasses("ghost", "sm")}
                  >
                    Edit
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </PageContainer>
  );
}
