import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Optional free-text note attached to whatever the caller points it at — a
 * component, a step, or the configuration as a whole. Always optional: nothing
 * in the flow blocks on it.
 */
interface CommentBoxProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  description?: string;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  className?: string;
}

export function CommentBox({
  value,
  onChange,
  label = "Comments",
  description = "Anything the variants above do not capture — constraints, references, exceptions.",
  placeholder,
  rows = 4,
  maxLength = 1000,
  className,
}: CommentBoxProps) {
  const fieldId = useId();

  return (
    <div
      className={cn(
        "border-line bg-surface rounded-xl border p-4 shadow-xs",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={fieldId}
          className="text-sm font-medium text-slate-900"
        >
          {label}{" "}
          <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <span className="text-xs text-slate-400">
          {value.length}/{maxLength}
        </span>
      </div>

      {description ? (
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      ) : null}

      <textarea
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        className="border-line focus:border-brand-400 mt-3 w-full resize-y rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
      />
    </div>
  );
}
