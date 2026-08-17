import { VariantCard } from "@/components/variants/VariantCard";
import type {
  ComponentSelection,
  VariantChoice,
} from "@/features/configurator/configTypes";
import { getVariantChoice } from "@/features/configurator/configTypes";
import type { VariantDefinition } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

interface VariantGridProps {
  variants: VariantDefinition[];
  selection: ComponentSelection;
  onChoiceChange: (variantId: string, choice: VariantChoice) => void;
  label: string;
  compact?: boolean;
  className?: string;
}

export function VariantGrid({
  variants,
  selection,
  onChoiceChange,
  label,
  compact = false,
  className,
}: VariantGridProps) {
  return (
    <section
      aria-label={label}
      className={cn(
        "grid gap-4",
        compact ? "grid-cols-2" : "sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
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
          compact={compact}
        />
      ))}
    </section>
  );
}
