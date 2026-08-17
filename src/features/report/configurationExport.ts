import {
  CONFIG_VERSION,
  type ConfigState,
} from "@/features/configurator/configTypes";
import type { ReportSpec } from "@/features/report/reportSpec";
import type { ReviewSummary } from "@/features/review/reviewSummary";

/**
 * The exported configuration file.
 *
 * Two audiences in one payload: `configuration` is the raw persisted state, so
 * an export can be read back by a future import without any lossy mapping, and
 * `resolved` is the same decisions written out with human labels, so a developer
 * can implement from the file without the variant catalogue in hand.
 */
export interface ConfigurationExport {
  exportedAt: string;
  schemaVersion: number;
  generator: string;
  client: ConfigState["client"];
  completion: {
    percent: number;
    answered: number;
    total: number;
    outstandingRequired: string[];
  };
  design: {
    palette: string;
    typography: string;
    direction: string[];
    spacing: Record<string, string>;
    radius: Record<string, string>;
  };
  resolved: Array<{
    group: string;
    component: string;
    componentId: string;
    required: boolean;
    status: string;
    preferred: string | null;
    acceptable: string[];
    rejected: string[];
    comments: string;
  }>;
  configuration: ConfigState;
}

export function buildConfigurationExport(
  config: ConfigState,
  review: ReviewSummary,
  spec: ReportSpec,
): ConfigurationExport {
  return {
    exportedAt: spec.generatedAt.toISOString(),
    schemaVersion: CONFIG_VERSION,
    generator: "UI Design Preference Configurator",
    client: config.client,
    completion: {
      percent: review.completionPercent,
      answered: review.answeredCount,
      total: review.totalCount,
      outstandingRequired: review.outstandingRequired.map((row) => row.title),
    },
    design: {
      palette: spec.colors.palette.name,
      typography: spec.typography.pairing.name,
      direction: spec.direction.qualities,
      spacing: Object.fromEntries(
        spec.spacing.spec.steps.map((step) => [step.name, step.value]),
      ),
      radius: Object.fromEntries(
        spec.radius.spec.steps.map((step) => [step.name, step.value]),
      ),
    },
    resolved: review.groups.flatMap((group) =>
      group.rows.map((row) => ({
        group: group.label,
        component: row.title,
        componentId: row.componentId,
        required: row.required,
        status: row.status,
        preferred: row.preferred?.title ?? null,
        acceptable: row.acceptable.map((variant) => variant.title),
        rejected: row.rejected.map((variant) => variant.title),
        comments: row.comments,
      })),
    ),
    configuration: config,
  };
}

/** Lowercase, hyphenated, safe as a filename on every platform. */
export function slugify(value: string, fallback: string): string {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || fallback;
}

export function exportFileName(spec: ReportSpec): string {
  const stamp = spec.generatedAt.toISOString().slice(0, 10);
  const name = slugify(
    [spec.clientName, spec.projectName].filter(Boolean).join(" "),
    "ui-design-configuration",
  );

  return `${name}-${stamp}.json`;
}

/**
 * Writes the payload to the user's downloads. Object URL is revoked on the next
 * task rather than immediately — Firefox cancels the download otherwise.
 */
export function downloadJson(fileName: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
