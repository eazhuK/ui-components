import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { CheckIcon, CloseIcon, SparkIcon } from "@/components/ui/icons";
import type { VariantChoice } from "@/features/configurator/configTypes";
import type { VariantDefinition } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

interface VariantCardProps {
  optionNumber: number;
  variant: VariantDefinition;
  choice: VariantChoice;
  onChoiceChange: (choice: VariantChoice) => void;
  compact?: boolean;
  className?: string;
}

const cardStates: Record<VariantChoice, string> = {
  preferred: "border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20",
  acceptable: "border-emerald-300 bg-emerald-50/30",
  // Dimmed rather than hidden: a rejection is still an answer worth seeing.
  rejected: "border-line bg-slate-50 opacity-60",
  undecided: "border-line bg-surface hover:border-slate-300",
};

const statusBadges: Record<
  Exclude<VariantChoice, "undecided">,
  { label: string; tone: BadgeTone; shortLabel?: string }
> = {
  preferred: { label: "Preferred", tone: "brand", shortLabel: "Pref" },
  acceptable: { label: "Acceptable", tone: "success", shortLabel: "Acc" },
  rejected: { label: "Rejected", tone: "neutral", shortLabel: "Rej" },
};

export function VariantCard({
  optionNumber,
  variant,
  choice,
  onChoiceChange,
  compact = false,
  className,
}: VariantCardProps) {
  const badge = choice === "undecided" ? null : statusBadges[choice];

  return (
    <article
      aria-label={`Option ${optionNumber}: ${variant.title}`}
      className={cn(
        "flex flex-col rounded-xl border transition-colors",
        compact ? "p-2" : "p-3",
        cardStates[choice],
        className,
      )}
    >
      <header className="flex items-start justify-between gap-1">
        <div className="min-w-0">
          <p className="text-[9px] font-semibold tracking-wide text-slate-400 uppercase">
            Opt {String(optionNumber).padStart(2, "0")}
          </p>
          <h3 className={cn("mt-0.5 truncate font-semibold text-slate-900", compact ? "text-[11px]" : "text-xs")}>
            {variant.title}
          </h3>
        </div>
        {badge ? (
          <Badge tone={badge.tone} className={cn(compact ? "px-1 py-0 text-[8px]" : "px-1.5 py-0.5 text-[9px]")}>
            {compact ? badge.shortLabel || badge.label : badge.label}
          </Badge>
        ) : null}
      </header>

      {/* Live preview frame: scaled down in compact mode so it fits tight spaces */}
      <div className={cn(
        "border-line bg-canvas mt-2 flex justify-center rounded-lg border overflow-hidden",
        compact ? "min-h-12 p-1" : "min-h-16 p-2"
      )}>
        <div 
          className={cn("w-full transform-gpu origin-top", compact ? "scale-[0.7]" : "scale-[0.85]")}
          style={compact ? { marginBottom: '-30%' } : { marginBottom: '-15%' }}
        >
          {variant.preview}
        </div>
      </div>

      <p className={cn("mt-2 text-slate-500", compact ? "text-[10px] leading-relaxed line-clamp-3" : "text-[11px] leading-snug line-clamp-4")}>
        {variant.description}
      </p>

      {variant.tags && variant.tags.length > 0 && !compact ? (
        <ul className="mt-2 flex flex-wrap gap-1">
          {variant.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <ChoiceControl
        variantTitle={variant.title}
        choice={choice}
        onChoiceChange={onChoiceChange}
        compact={compact}
        className={cn("mt-auto pt-2", compact ? "mt-2" : "mt-3")}
      />
    </article>
  );
}

const CHOICES = [
  {
    value: "preferred",
    label: "Preferred",
    shortLabel: "Pref",
    icon: SparkIcon,
    active: "bg-brand-600 border-brand-600 text-white",
  },
  {
    value: "acceptable",
    label: "Acceptable",
    shortLabel: "Acc",
    icon: CheckIcon,
    active: "bg-emerald-600 border-emerald-600 text-white",
  },
  {
    value: "rejected",
    label: "Reject",
    shortLabel: "Rej",
    icon: CloseIcon,
    active: "bg-slate-700 border-slate-700 text-white",
  },
] as const;

function ChoiceControl({
  variantTitle,
  choice,
  onChoiceChange,
  compact,
  className,
}: {
  variantTitle: string;
  choice: VariantChoice;
  onChoiceChange: (choice: VariantChoice) => void;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-line grid gap-1 border-t",
        compact ? "grid-cols-3 gap-1" : "grid-cols-3 gap-1.5",
        className,
      )}
    >
      {CHOICES.map(({ value, label, shortLabel, icon: Icon, active }) => {
        const isActive = choice === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={isActive}
            aria-label={`${label}: ${variantTitle}`}
            onClick={() => onChoiceChange(isActive ? "undecided" : value)}
            className={cn(
              "inline-flex items-center justify-center gap-1 rounded-lg border font-medium transition-colors",
              compact ? "h-6 px-1 text-[10px]" : "h-7 px-1 text-[11px]",
              isActive
                ? active
                : "border-line bg-surface text-slate-500 hover:bg-slate-50 hover:text-slate-900",
            )}
          >
            <Icon className={cn("shrink-0", compact ? "size-3" : "size-3")} />
            <span className="truncate">{compact ? shortLabel : label}</span>
          </button>
        );
      })}
    </div>
  );
}
