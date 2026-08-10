import { CommentBox } from "@/components/variants/CommentBox";
import { ComponentHeader } from "@/components/variants/ComponentHeader";
import { SelectionSummary } from "@/components/variants/SelectionSummary";
import { VariantGrid } from "@/components/variants/VariantGrid";
import { useConfig } from "@/features/configurator/ConfigContext";
import type { VariantChoice } from "@/features/configurator/configTypes";
import {
  findVariant,
  findVariants,
  type ComponentVariantConfig,
} from "@/features/variants/variantTypes";

/**
 * The whole component page, driven by one data entry. Give it a
 * `ComponentVariantConfig` and it renders the header, the variant grid, the
 * running summary and the comment field, reading and writing the shared
 * configuration itself.
 *
 * Every component in the catalogue reuses this page — there is no per-component
 * screen to write, only a per-component data entry.
 */
interface ComponentSelectionPageProps {
  config: ComponentVariantConfig;
  /** Slot for navigation between components, rendered under the grid. */
  footer?: React.ReactNode;
}

export function ComponentSelectionPage({
  config,
  footer,
}: ComponentSelectionPageProps) {
  const { getComponentSelection, setVariantChoice, setComponentComment } =
    useConfig();

  const selection = getComponentSelection(config.id);
  const preferred = findVariant(config, selection.preferredVariant);
  const acceptable = findVariants(config, selection.selectedVariants);
  const rejected = findVariants(config, selection.rejectedVariants);

  const handleChoiceChange = (variantId: string, choice: VariantChoice) =>
    setVariantChoice(config.id, variantId, choice);

  // No bulk action in the reducer — clearing is just every reviewed variant
  // going back to undecided, which React batches into one render.
  const handleClear = () => {
    for (const variant of [...acceptable, ...rejected]) {
      setVariantChoice(config.id, variant.id, "undecided");
    }
  };

  return (
    <div className="space-y-6">
      <ComponentHeader
        eyebrow={config.group}
        title={config.title}
        description={config.description}
        guidance={config.guidance}
        variantCount={config.variants.length}
        reviewedCount={acceptable.length + rejected.length}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem] xl:items-start">
        <div className="min-w-0 space-y-6">
          <VariantGrid
            label={`${config.title} variants`}
            variants={config.variants}
            selection={selection}
            onChoiceChange={handleChoiceChange}
            className="xl:grid-cols-2 2xl:grid-cols-3"
          />
          {footer}
        </div>

        <aside className="space-y-4 xl:sticky xl:top-6">
          <SelectionSummary
            totalVariants={config.variants.length}
            preferred={preferred}
            acceptable={acceptable}
            rejected={rejected}
            onClear={handleClear}
          />
          <CommentBox
            value={selection.comments}
            onChange={(comment) => setComponentComment(config.id, comment)}
            label={`Notes on ${config.title.toLowerCase()}`}
            placeholder={config.commentPlaceholder}
          />
        </aside>
      </div>
    </div>
  );
}
