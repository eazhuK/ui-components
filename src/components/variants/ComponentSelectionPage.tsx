import { CommentBox } from "@/components/variants/CommentBox";
import { ComponentHeader } from "@/components/variants/ComponentHeader";
import { SelectionSummary } from "@/components/variants/SelectionSummary";
import { VariantGrid } from "@/components/variants/VariantGrid";
import { LivePreviewPanel } from "@/components/preview/LivePreviewPanel";
import { useConfig } from "@/features/configurator/ConfigContext";
import type { VariantChoice } from "@/features/configurator/configTypes";
import {
  findVariant,
  findVariants,
  type ComponentVariantConfig,
} from "@/features/variants/variantTypes";

interface ComponentSelectionPageProps {
  config: ComponentVariantConfig;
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

  const handleClear = () => {
    for (const variant of [...acceptable, ...rejected]) {
      setVariantChoice(config.id, variant.id, "undecided");
    }
  };

  const showsPreview = Boolean(config.showsLivePreview);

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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectionSummary
          totalVariants={config.variants.length}
          preferred={preferred}
          acceptable={acceptable}
          rejected={rejected}
          onClear={handleClear}
          compact={true}
        />
        <CommentBox
          value={selection.comments}
          onChange={(comment) => setComponentComment(config.id, comment)}
          label={`Notes on ${config.title.toLowerCase()}`}
          placeholder={config.commentPlaceholder}
          compact={true}
        />
      </div>

      {showsPreview ? (
        <div className="grid gap-2.5 xl:grid-cols-[minmax(0,40%)_minmax(0,60%)] xl:items-start">
          {/* LEFT: Variants (40%), independent vertical scroll */}
          <div className="min-w-0 xl:max-h-[calc(100vh-10rem)] xl:overflow-y-auto xl:pr-2 space-y-6">
            <VariantGrid
              label={`${config.title} variants`}
              variants={config.variants}
              selection={selection}
              onChoiceChange={handleChoiceChange}
              compact={true}
            />
            {footer}
          </div>

          {/* RIGHT: Live Preview (60%), sticky */}
          <aside className="xl:sticky xl:top-6">
            <div 
              className="origin-top-left transform-gpu"
              style={{ 
                transform: 'scale(0.65)', 
                width: '153.846%',
                marginBottom: '-35%' 
              }}
            >
              <LivePreviewPanel />
            </div>
          </aside>
        </div>
      ) : (
        <div className="flex flex-col space-y-6">
          <VariantGrid
            label={`${config.title} variants`}
            variants={config.variants}
            selection={selection}
            onChoiceChange={handleChoiceChange}
          />
          {footer}
        </div>
      )}
    </div>
  );
}
