import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlusIcon } from "@/components/ui/icons";
import { useConfig } from "@/features/configurator/ConfigContext";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { FIRST_STEP_ID } from "@/features/configurator/steps";
import {
  PROJECT_TYPES,
  type Configuration,
} from "@/features/configurator/types";
import { cn } from "@/lib/cn";

type Tab = "draft" | "saved";

export default function Dashboard() {
  const navigate = useNavigate();
  const { config, loadConfig } = useConfig();
  const {
    draft,
    savedConfigurations,
    completedStepCount,
    totalStepCount,
    saveDraft,
    loadDraft,
    deleteSavedConfiguration,
  } = useConfigurator();

  const [activeTab, setActiveTab] = useState<Tab>("draft");

  function handleOpen(configuration: Configuration) {
    loadConfig(configuration.config);
    loadDraft(configuration.id);
    navigate(
      configuration.status === "completed"
        ? ROUTES.report
        : ROUTES.wizardStep(FIRST_STEP_ID),
    );
  }

  function handleDelete(configuration: Configuration) {
    const confirmed = window.confirm(
      `Delete “${configuration.meta.name || "Untitled configuration"}” from saved projects?`,
    );

    if (confirmed) deleteSavedConfiguration(configuration.id);
  }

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

      {/* ── Stats row ── */}
      <dl className="grid gap-4 sm:grid-cols-3">
        <Stat label="Saved configurations" value={savedConfigurations.length} />
        <Stat label="Drafts in progress" value={draft ? 1 : 0} />
        <Stat
          label="Preferences captured"
          value={`${completedStepCount}/${totalStepCount}`}
        />
      </dl>

      {/* ── Tabbed card ── */}
      <Card padded={false} className="overflow-hidden">
        {/* Tab strip */}
        <div className="flex border-b border-slate-100">
          <TabButton
            active={activeTab === "draft"}
            onClick={() => setActiveTab("draft")}
            label="Current draft"
            count={draft ? 1 : 0}
          />
          <TabButton
            active={activeTab === "saved"}
            onClick={() => setActiveTab("saved")}
            label="Saved projects"
            count={savedConfigurations.length}
          />
        </div>

        {/* Tab content */}
        {activeTab === "draft" ? (
          <div>
            {draft ? (
              <DraftRow
                draft={draft}
                completedStepCount={completedStepCount}
                totalStepCount={totalStepCount}
                onSave={() => {
                  saveDraft(config);
                  setActiveTab("saved");
                }}
              />
            ) : (
              <NoDraftState />
            )}
          </div>
        ) : (
          <div>
            {savedConfigurations.length === 0 ? (
              <SavedEmptyState />
            ) : (
              <ul className="divide-y divide-slate-100">
                {savedConfigurations.map((configuration) => (
                  <li
                    key={configuration.id}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    {/* Icon */}
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50">
                      <DocumentIcon />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {configuration.meta.name || "Untitled configuration"}
                        </p>
                        <Badge
                          tone={
                            configuration.status === "completed"
                              ? "success"
                              : "brand"
                          }
                        >
                          {configuration.status === "completed"
                            ? "Completed"
                            : "Draft"}
                        </Badge>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {PROJECT_TYPES.find(
                          (t) => t.value === configuration.meta.projectType,
                        )?.label ?? configuration.meta.projectType}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-xs font-medium text-slate-500">Last edited</p>
                      <p className="text-xs text-slate-700">
                        {formatDate(configuration.updatedAt)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleOpen(configuration)}
                      >
                        {configuration.status === "completed"
                          ? "View report"
                          : "Open"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(configuration)}
                      >
                        Delete
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Card>
    </PageContainer>
  );
}

/* ────────────────────────────────────────────────────── */
/*  Sub-components (all purely presentational)           */
/* ────────────────────────────────────────────────────── */

function TabButton({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 border-b-2 px-5 py-3.5 text-sm font-semibold transition-colors",
        active
          ? "border-brand-600 text-slate-900"
          : "border-transparent text-slate-500 hover:text-slate-700",
      )}
    >
      {label}
      <span
        className={cn(
          "inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold",
          active
            ? "bg-brand-100 text-brand-700"
            : "bg-slate-100 text-slate-500",
        )}
      >
        {count}
      </span>
    </button>
  );
}

function DraftRow({
  draft,
  completedStepCount,
  totalStepCount,
  onSave,
}: {
  draft: NonNullable<ReturnType<typeof useConfigurator>["draft"]>;
  completedStepCount: number;
  totalStepCount: number;
  onSave: () => void;
}) {
  const projectLabel =
    PROJECT_TYPES.find((t) => t.value === draft.meta.projectType)?.label ??
    draft.meta.projectType;

  return (
    <div className="flex items-center gap-4 px-6 py-5">
      {/* Document icon */}
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50">
        <DocumentIcon />
      </span>

      {/* Name + meta */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-semibold text-slate-900">
            {draft.meta.name || "Untitled configuration"}
          </p>
          <Badge tone={draft.status === "completed" ? "success" : "brand"}>
            {draft.status === "completed" ? "Completed" : "Draft"}
          </Badge>
        </div>
        <p className="mt-0.5 text-xs text-slate-500">
          {projectLabel} · {completedStepCount} of {totalStepCount} steps answered
        </p>
      </div>

      {/* Last edited */}
      <div className="hidden shrink-0 text-right sm:block">
        <p className="text-xs font-medium text-slate-400">Last edited</p>
        <p className="mt-0.5 text-xs text-slate-700">
          {formatDate(draft.updatedAt)}
        </p>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onSave}>
          Save
        </Button>
        <Link to={ROUTES.review} className={buttonClasses("secondary", "sm")}>
          Review
        </Link>
        <Link
          to={ROUTES.wizardStep(FIRST_STEP_ID)}
          className={buttonClasses("primary", "sm")}
        >
          Continue wizard
        </Link>
        {/* Three-dot menu (presentational — no dropdown wired) */}
        <button
          type="button"
          aria-label="More options"
          className="grid size-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <EllipsisVerticalIcon />
        </button>
      </div>
    </div>
  );
}

function NoDraftState() {
  return (
    <div className="flex flex-col items-center gap-4 py-14 text-center">
      <ClipboardIllustration />
      <div>
        <p className="text-sm font-semibold text-slate-800">No draft in progress</p>
        <p className="mt-1 text-sm text-slate-500">
          Create a configuration to get started.
        </p>
      </div>
      <Link
        to={ROUTES.newConfiguration}
        className={buttonClasses("primary", "sm")}
      >
        <PlusIcon className="size-4" />
        New configuration
      </Link>
    </div>
  );
}

function SavedEmptyState() {
  return (
    <div className="flex flex-col items-center gap-4 py-14 text-center">
      <ClipboardIllustration />
      <div>
        <p className="text-sm font-semibold text-slate-800">Nothing saved yet</p>
        <p className="mt-1 text-sm text-slate-500">
          Save the current draft to keep a restorable snapshot for this session.
        </p>
      </div>
    </div>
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

/* ── Helpers ── */
function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/* ── Inline SVGs (no new dependency) ── */
function DocumentIcon() {
  return (
    <svg
      className="size-5 text-brand-600"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function EllipsisVerticalIcon() {
  return (
    <svg
      className="size-4"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="8" cy="3" r="1.25" />
      <circle cx="8" cy="8" r="1.25" />
      <circle cx="8" cy="13" r="1.25" />
    </svg>
  );
}

function ClipboardIllustration() {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="opacity-90"
    >
      {/* Glow ring */}
      <circle cx="40" cy="40" r="38" fill="#EEF2FF" />

      {/* Sparkle top-left */}
      <path
        d="M14 16l1.2 2.8L18 20l-2.8 1.2L14 24l-1.2-2.8L10 20l2.8-1.2z"
        fill="#C7D2FE"
        opacity="0.7"
      />
      {/* Sparkle bottom-right */}
      <path
        d="M64 56l1 2.2L67 59l-2.2 1L64 62l-1-2.2L61 59l2.2-1z"
        fill="#C7D2FE"
        opacity="0.7"
      />

      {/* Clipboard body */}
      <rect x="23" y="20" width="34" height="42" rx="4" fill="#E0E7FF" />
      <rect x="25" y="22" width="30" height="38" rx="3" fill="white" />

      {/* Clipboard clip */}
      <rect x="33" y="16" width="14" height="9" rx="3" fill="#6366F1" />
      <rect x="35.5" y="18" width="9" height="5" rx="1.5" fill="white" opacity="0.4" />

      {/* Lines */}
      <rect x="30" y="34" width="20" height="2.5" rx="1.25" fill="#C7D2FE" />
      <rect x="30" y="40" width="14" height="2.5" rx="1.25" fill="#C7D2FE" />
      <rect x="30" y="46" width="17" height="2.5" rx="1.25" fill="#C7D2FE" />

      {/* Check badge */}
      <circle cx="52" cy="52" r="10" fill="#6366F1" />
      <path
        d="M47.5 52.5l3 3 5.5-6"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
