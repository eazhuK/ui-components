import { ROUTES } from "@/app/routes";
import type { ComponentSelection } from "@/features/configurator/configTypes";
import {
  groupComponentConfigs,
  type ReviewGroup,
} from "@/features/review/reviewGroups";
import {
  findVariant,
  findVariants,
  type ComponentVariantConfig,
  type VariantDefinition,
} from "@/features/variants/variantTypes";

/**
 * The read model behind both deliverables: one pass over the catalogue and the
 * stored selections, producing everything the review page and the printable
 * report need. Neither screen recomputes anything — they render this.
 */

/**
 * `needs-preference` is deliberately distinct from `unanswered`: the client has
 * narrowed the field but not committed, which is a different conversation to
 * have than "you have not looked at this yet".
 */
export type ComponentReviewStatus =
  | "answered"
  | "needs-preference"
  | "unanswered";

export interface ComponentReviewRow {
  componentId: string;
  title: string;
  description: string;
  groupId: string;
  groupLabel: string;
  required: boolean;
  status: ComponentReviewStatus;
  totalVariants: number;
  preferred: VariantDefinition | null;
  /** Acceptable variants with the preferred one removed — it is reported separately. */
  acceptable: VariantDefinition[];
  rejected: VariantDefinition[];
  comments: string;
  /** Where the Edit button goes: the component's own selection page. */
  editPath: string;
}

export interface ReviewGroupSummary {
  id: string;
  label: string;
  description: string;
  required: boolean;
  rows: ComponentReviewRow[];
  totalCount: number;
  answeredCount: number;
}

export interface ReviewSummary {
  groups: ReviewGroupSummary[];
  totalCount: number;
  /** Components with a preferred variant chosen. */
  answeredCount: number;
  /** Acceptable variants marked, but no preferred one promoted. */
  needsPreferenceCount: number;
  /** 0–100, over the whole catalogue. */
  completionPercent: number;
  requiredTotalCount: number;
  requiredAnsweredCount: number;
  /** Required components still without a preferred variant, in catalogue order. */
  outstandingRequired: ComponentReviewRow[];
  /** Every answered row, for the report's component table. */
  answeredRows: ComponentReviewRow[];
  rowsWithComments: ComponentReviewRow[];
  isComplete: boolean;
}

function statusOf(
  selection: ComponentSelection,
  hasAcceptable: boolean,
): ComponentReviewStatus {
  if (selection.preferredVariant) return "answered";

  return hasAcceptable ? "needs-preference" : "unanswered";
}

export function buildReviewSummary(
  getComponentSelection: (componentId: string) => ComponentSelection,
): ReviewSummary {
  const groups: ReviewGroupSummary[] = groupComponentConfigs().map(
    ({ group, configs }) => {
      const rows = configs.map((config) =>
        buildRow(config, group, getComponentSelection(config.id)),
      );

      return {
        id: group.id,
        label: group.label,
        description: group.description,
        required: group.required,
        rows,
        totalCount: rows.length,
        answeredCount: rows.filter((row) => row.status === "answered").length,
      };
    },
  );

  const rows = groups.flatMap((group) => group.rows);
  const answeredRows = rows.filter((row) => row.status === "answered");
  const requiredRows = rows.filter((row) => row.required);
  const outstandingRequired = requiredRows.filter(
    (row) => row.status !== "answered",
  );

  return {
    groups,
    totalCount: rows.length,
    answeredCount: answeredRows.length,
    needsPreferenceCount: rows.filter(
      (row) => row.status === "needs-preference",
    ).length,
    // An empty catalogue is 0% rather than a division by zero.
    completionPercent:
      rows.length === 0
        ? 0
        : Math.round((answeredRows.length / rows.length) * 100),
    requiredTotalCount: requiredRows.length,
    requiredAnsweredCount: requiredRows.length - outstandingRequired.length,
    outstandingRequired,
    answeredRows,
    rowsWithComments: rows.filter((row) => row.comments.trim().length > 0),
    isComplete: rows.length > 0 && outstandingRequired.length === 0,
  };
}

function buildRow(
  config: ComponentVariantConfig,
  group: ReviewGroup,
  selection: ComponentSelection,
): ComponentReviewRow {
  const preferred = findVariant(config, selection.preferredVariant);
  const acceptable = findVariants(config, selection.selectedVariants).filter(
    (variant) => variant.id !== preferred?.id,
  );

  return {
    componentId: config.id,
    title: config.title,
    description: config.description,
    groupId: group.id,
    groupLabel: group.label,
    required: group.required,
    status: statusOf(selection, acceptable.length > 0),
    totalVariants: config.variants.length,
    preferred,
    acceptable,
    rejected: findVariants(config, selection.rejectedVariants),
    comments: selection.comments,
    editPath: ROUTES.component(config.id),
  };
}
