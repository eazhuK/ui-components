import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { CheckIcon, CloseIcon, SparkIcon } from "@/components/ui/icons";
import type { VariantChoice } from "@/features/configurator/configTypes";
import type { VariantDefinition } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

/**
 * One variant, presented as option N of a component's set. Entirely
 * presentational — it knows nothing about which component it belongs to or where
 * the choice is stored, so the same card renders every component in the app.
 */
interface VariantCardProps {
  /** 1-based position in the grid, shown so choices can be discussed by number. */
  optionNumber: number;
  variant: VariantDefinition;
  choice: VariantChoice;
  onChoiceChange: (choice: VariantChoice) => void;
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
  { label: string; tone: BadgeTone }
> = {
  preferred: { label: "Preferred", tone: "brand" },
  acceptable: { label: "Acceptable", tone: "success" },
  rejected: { label: "Rejected", tone: "neutral" },
};

export function VariantCard({
  optionNumber,
  variant,
  choice,
  onChoiceChange,
  className,
}: VariantCardProps) {
  const badge = choice === "undecided" ? null : statusBadges[choice];

  return (
    <article
      aria-label={`Option ${optionNumber}: ${variant.title}`}
      className={cn(
        "flex flex-col rounded-xl border p-4 transition-colors",
        cardStates[choice],
        className,
      )}
    >
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Option {String(optionNumber).padStart(2, "0")}
          </p>
          <h3 className="mt-0.5 truncate text-sm font-semibold text-slate-900">
            {variant.title}
          </h3>
        </div>
        {badge ? <Badge tone={badge.tone}>{badge.label}</Badge> : null}
      </header>

      {/* Live preview frame: real markup, sized consistently so the grid aligns. */}
      <div className="border-line bg-canvas mt-3 grid min-h-28 place-items-center rounded-lg border p-4">
        {variant.preview}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        {variant.description}
      </p>

      {variant.tags && variant.tags.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-1">
          {variant.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500"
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
        className="mt-4 pt-3"
      />
    </article>
  );
}

const CHOICES = [
  {
    value: "preferred",
    label: "Preferred",
    icon: SparkIcon,
    active: "bg-brand-600 border-brand-600 text-white",
  },
  {
    value: "acceptable",
    label: "Acceptable",
    icon: CheckIcon,
    active: "bg-emerald-600 border-emerald-600 text-white",
  },
  {
    value: "rejected",
    label: "Reject",
    icon: CloseIcon,
    active: "bg-slate-700 border-slate-700 text-white",
  },
] as const satisfies ReadonlyArray<{
  value: Exclude<VariantChoice, "undecided">;
  label: string;
  icon: typeof CheckIcon;
  active: string;
}>;

/**
 * The verdict control. Pressing the active choice again clears it back to
 * undecided, so a card can be un-answered without a fourth button.
 */
function ChoiceControl({
  variantTitle,
  choice,
  onChoiceChange,
  className,
}: {
  variantTitle: string;
  choice: VariantChoice;
  onChoiceChange: (choice: VariantChoice) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-line mt-auto grid grid-cols-3 gap-1.5 border-t",
        className,
      )}
    >
      {CHOICES.map(({ value, label, icon: Icon, active }) => {
        const isActive = choice === value;

        return (
          <button
            key={value}
            type="button"
            aria-pressed={isActive}
            aria-label={`${label}: ${variantTitle}`}
            onClick={() => onChoiceChange(isActive ? "undecided" : value)}
            className={cn(
              "inline-flex h-8 items-center justify-center gap-1 rounded-lg border px-1 text-xs font-medium transition-colors",
              isActive
                ? active
                : "border-line bg-surface text-slate-500 hover:bg-slate-50 hover:text-slate-900",
            )}
          >
            <Icon className="size-3 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
