import { useId } from "react";
import { cn } from "@/lib/cn";

interface CommentBoxProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  description?: string;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  compact?: boolean;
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
  compact = false,
  className,
}: CommentBoxProps) {
  const fieldId = useId();
  const actualRows = compact ? 2 : rows;

  return (
    <div
      className={cn(
        "border-line bg-surface rounded-xl border shadow-xs flex flex-col",
        compact ? "p-3" : "p-4",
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

      {!compact && description ? (
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      ) : null}

      <textarea
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={actualRows}
        maxLength={maxLength}
        placeholder={placeholder}
        className={cn(
          "border-line focus-visible:border-brand-500 focus-visible:ring-brand-500/20 block w-full resize-none rounded-lg border bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:ring-4 focus-visible:outline-none transition-shadow",
          compact ? "mt-2" : "mt-3"
        )}
      />
    </div>
  );
}
