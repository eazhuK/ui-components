import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import type {
  ComponentReviewRow,
  ReviewGroupSummary,
} from "@/features/review/reviewSummary";
import { cn } from "@/lib/cn";

/**
 * One review section: every component in the group with its preferred variant,
 * the alternatives the client will accept, their comment, and a way back to the
 * page that decided it.
 *
 * Generic over the group — the six sections are data, so this renders all of
 * them and any future one without change.
 */
interface ReviewGroupCardProps {
  group: ReviewGroupSummary;
}

export function ReviewGroupCard({ group }: ReviewGroupCardProps) {
  const isComplete = group.totalCount > 0 && group.answeredCount === group.totalCount;

  return (
    <Card padded={false} id={`review-${group.id}`}>
      <CardHeader
        title={
          <span className="flex items-center gap-2">
            {group.label}
            {group.required ? (
              <span className="text-xs font-normal text-slate-400">Required</span>
            ) : (
              <span className="text-xs font-normal text-slate-400">Optional</span>
            )}
          </span>
        }
        description={group.description}
        action={
          group.totalCount > 0 ? (
            <Badge tone={isComplete ? "success" : "warning"}>
              {group.answeredCount}/{group.totalCount} decided
            </Badge>
          ) : (
            <Badge>Not in catalogue yet</Badge>
          )
        }
        className="p-5"
      />

      {group.totalCount === 0 ? (
        <p className="border-line border-t px-5 py-4 text-sm text-slate-500">
          No {group.label.toLowerCase()} components have been added to the
          catalogue yet. This section appears in the report as soon as they are.
        </p>
      ) : (
        <ul className="divide-line border-line divide-y border-t">
          {group.rows.map((row) => (
            <ReviewRow key={row.componentId} row={row} />
          ))}
        </ul>
      )}
    </Card>
  );
}

function ReviewRow({ row }: { row: ComponentReviewRow }) {
  // Unanswered required components are the point of the review page, so the row
  // itself carries the warning rather than only a badge inside it.
  const isBlocking = row.required && row.status !== "answered";

  return (
    <li
      className={cn(
        "flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between",
        isBlocking && "bg-amber-50/60",
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-slate-900">{row.title}</p>
          <StatusBadge row={row} />
        </div>

        <dl className="mt-2 space-y-1.5 text-sm">
          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-xs text-slate-400">Preferred</dt>
            <dd className="min-w-0">
              {row.preferred ? (
                <span className="font-medium text-slate-900">
                  {row.preferred.title}
                </span>
              ) : (
                <span className={isBlocking ? "text-amber-700" : "text-slate-400"}>
                  {row.status === "needs-preference"
                    ? "Shortlisted, but no preference chosen"
                    : "No selection yet"}
                </span>
              )}
            </dd>
          </div>

          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-xs text-slate-400">Acceptable</dt>
            <dd className="flex min-w-0 flex-wrap gap-1">
              {row.acceptable.length > 0 ? (
                row.acceptable.map((variant) => (
                  <Badge key={variant.id} tone="success">
                    {variant.title}
                  </Badge>
                ))
              ) : (
                <span className="text-sm text-slate-400">None</span>
              )}
            </dd>
          </div>

          <div className="flex gap-2">
            <dt className="w-24 shrink-0 text-xs text-slate-400">Comments</dt>
            <dd className="min-w-0 text-sm text-slate-600">
              {row.comments.trim() ? (
                <span className="whitespace-pre-line">{row.comments.trim()}</span>
              ) : (
                <span className="text-slate-400">None</span>
              )}
            </dd>
          </div>
        </dl>
      </div>

      <Link
        to={row.editPath}
        aria-label={`Edit ${row.title} selection`}
        className={buttonClasses("secondary", "sm", "shrink-0")}
      >
        Edit
      </Link>
    </li>
  );
}

function StatusBadge({ row }: { row: ComponentReviewRow }) {
  if (row.status === "answered") {
    return <Badge tone="success">Decided</Badge>;
  }

  if (row.status === "needs-preference") {
    return <Badge tone="warning">Needs a preference</Badge>;
  }

  return (
    <Badge tone={row.required ? "warning" : "neutral"}>
      {row.required ? "Required · not answered" : "Not answered"}
    </Badge>
  );
}
