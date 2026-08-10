import { Link } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlusIcon, SparkIcon } from "@/components/ui/icons";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { FIRST_STEP_ID } from "@/features/configurator/steps";
import { PROJECT_TYPES } from "@/features/configurator/types";

export default function Dashboard() {
  const { draft, completed, completedStepCount, totalStepCount } =
    useConfigurator();

  return (
    <PageContainer width="wide">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Start a new design preference configuration, or pick up where you left off."
        actions={
          <Link
            to={ROUTES.newConfiguration}
            className={buttonClasses("primary", "md")}
          >
            <PlusIcon className="size-4" />
            New configuration
          </Link>
        }
      />

      <dl className="grid gap-4 sm:grid-cols-3">
        <Stat label="Completed configurations" value={completed.length} />
        <Stat label="Drafts in progress" value={draft ? 1 : 0} />
        <Stat
          label="Preferences captured"
          value={`${completedStepCount}/${totalStepCount}`}
        />
      </dl>

      <section>
        <CardHeader
          title="Current draft"
          description="Only one configuration is edited at a time in this prototype."
          className="mb-4"
        />

        {draft ? (
          <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate font-medium text-slate-900">
                  {draft.meta.name || "Untitled configuration"}
                </p>
                <Badge tone={draft.status === "completed" ? "success" : "brand"}>
                  {draft.status === "completed" ? "Completed" : "Draft"}
                </Badge>
              </div>
              <p className="mt-1 truncate text-sm text-slate-500">
                {PROJECT_TYPES.find(
                  (type) => type.value === draft.meta.projectType,
                )?.label ?? draft.meta.projectType}
                {" · "}
                {completedStepCount} of {totalStepCount} steps answered
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link
                to={ROUTES.review}
                className={buttonClasses("secondary", "md")}
              >
                Review
              </Link>
              <Link
                to={ROUTES.wizardStep(FIRST_STEP_ID)}
                className={buttonClasses("primary", "md")}
              >
                Continue wizard
              </Link>
            </div>
          </Card>
        ) : (
          <EmptyState
            icon={<SparkIcon className="size-5" />}
            title="No configuration in progress"
            description="Create a configuration to describe the project, then walk the design wizard to capture preferences."
            action={
              <Link
                to={ROUTES.newConfiguration}
                className={buttonClasses("primary", "md")}
              >
                <PlusIcon className="size-4" />
                New configuration
              </Link>
            }
          />
        )}
      </section>

      <section>
        <CardHeader
          title="Completed"
          description="Finished configurations from this session."
          className="mb-4"
        />

        {completed.length === 0 ? (
          <EmptyState
            title="Nothing completed yet"
            description="Configurations appear here once you generate a final report."
          />
        ) : (
          <Card padded={false}>
            <ul className="divide-line divide-y">
              {completed.map((configuration) => (
                <li
                  key={configuration.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {configuration.meta.name || "Untitled configuration"}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Updated{" "}
                      {new Date(configuration.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <Link
                    to={ROUTES.report}
                    className={buttonClasses("secondary", "sm")}
                  >
                    View report
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </section>
    </PageContainer>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </dd>
    </Card>
  );
}
