import { VariantCard } from "@/components/variants/VariantCard";
import type {
  ComponentSelection,
  VariantChoice,
} from "@/features/configurator/configTypes";
import { getVariantChoice } from "@/features/configurator/configTypes";
import type { VariantDefinition } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

/**
 * Renders any component's variant list as a responsive grid of cards. It takes
 * the whole selection rather than a per-variant flag so a card's state is always
 * derived from one source — there is no local copy to drift.
 */
interface VariantGridProps {
  variants: VariantDefinition[];
  selection: ComponentSelection;
  onChoiceChange: (variantId: string, choice: VariantChoice) => void;
  /** Announced to screen readers as the group label, e.g. "Button Style options". */
  label: string;
  className?: string;
}

export function VariantGrid({
  variants,
  selection,
  onChoiceChange,
  label,
  className,
}: VariantGridProps) {
  return (
    <section
      aria-label={label}
      className={cn(
        "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
        className,
      )}
    >
      {variants.map((variant, index) => (
        <VariantCard
          key={variant.id}
          optionNumber={index + 1}
          variant={variant}
          choice={getVariantChoice(selection, variant.id)}
          onChoiceChange={(choice) => onChoiceChange(variant.id, choice)}
        />
      ))}
    </section>
  );
}
