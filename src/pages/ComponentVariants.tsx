import { Link, Navigate, useParams } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { buttonClasses } from "@/components/ui/Button";
import { LivePreviewPanel } from "@/components/preview/LivePreviewPanel";
import { ComponentSelectionPage } from "@/components/variants/ComponentSelectionPage";
import {
  COMPONENT_CONFIGS,
  FIRST_COMPONENT_ID,
  getComponentConfig,
} from "@/features/variants/componentCatalog";
import { cn } from "@/lib/cn";

/**
 * Route shell for `/components/:componentId`. Its only job is turning the URL
 * into a config entry — the page itself is generic, so this file never grows as
 * components are added.
 */
export default function ComponentVariants() {
  const { componentId } = useParams<{ componentId: string }>();
  const config = getComponentConfig(componentId);

  if (!config) {
    return <Navigate to={ROUTES.component(FIRST_COMPONENT_ID)} replace />;
  }

  const index = COMPONENT_CONFIGS.findIndex((entry) => entry.id === config.id);
  const next = COMPONENT_CONFIGS[index + 1];

  return (
    <PageContainer width="wide">
      <nav aria-label="Components" className="flex flex-wrap gap-1">
        {COMPONENT_CONFIGS.map((entry) => (
          <Link
            key={entry.id}
            to={ROUTES.component(entry.id)}
            aria-current={entry.id === config.id ? "page" : undefined}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              entry.id === config.id
                ? "bg-brand-50 text-brand-700"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
            )}
          >
            {entry.title}
          </Link>
        ))}
      </nav>

      {/* Foundation sections preview themselves: colour and type are only
          judgeable on a whole screen, not on a swatch. */}
      {config.showsLivePreview ? <LivePreviewPanel /> : null}

      <ComponentSelectionPage
        config={config}
        footer={
          next ? (
            <div className="flex justify-end">
              <Link
                to={ROUTES.component(next.id)}
                className={buttonClasses("secondary", "md")}
              >
                Next: {next.title} →
              </Link>
            </div>
          ) : null
        }
      />
    </PageContainer>
  );
}
