import { ReportSection } from "@/components/report/ReportSection";
import type { ReportComment } from "@/features/report/reportSpec";

/**
 * Everything the client wrote, collected in one place at the end of the document
 * — the notes are usually where the constraints and exceptions live, so they get
 * their own section rather than only appearing beside each component.
 */
interface ReportCommentsProps {
  index: string;
  comments: ReportComment[];
}

export function ReportComments({ index, comments }: ReportCommentsProps) {
  return (
    <ReportSection
      index={index}
      title="Client comments"
      description="Verbatim notes captured during the configuration."
      action={<>{comments.length} note{comments.length === 1 ? "" : "s"}</>}
    >
      {comments.length === 0 ? (
        <p className="text-sm text-slate-500">
          No comments were left on this configuration.
        </p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment, position) => (
            <li
              // Two components can share a title, so the position disambiguates.
              key={`${comment.source}-${comment.label}-${position}`}
              className="report-row border-l-2 border-slate-300 pl-4"
            >
              <p className="text-sm font-medium text-slate-900">
                {comment.label}
                <span className="ml-2 text-xs font-normal text-slate-400">
                  {comment.source}
                </span>
              </p>
              <p className="mt-1 text-sm whitespace-pre-line text-slate-700">
                {comment.text}
              </p>
            </li>
          ))}
        </ul>
      )}
    </ReportSection>
  );
}
