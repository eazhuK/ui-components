import { Link, Navigate, useParams } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PageContainer } from "@/components/layout/PageContainer";
import { buttonClasses } from "@/components/ui/Button";
import { ComponentSelectionPage } from "@/components/variants/ComponentSelectionPage";
import {
  COMPONENT_CONFIGS,
  FIRST_COMPONENT_ID,
  getComponentConfig,
} from "@/features/variants/componentCatalog";
import { cn } from "@/lib/cn";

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
      <nav aria-label="Components" className="flex flex-wrap gap-1 mb-6">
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

      <ComponentSelectionPage
        config={config}
        footer={
          next ? (
            <div className="flex justify-end mt-8">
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
