import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";

/**
 * Wizard, review and report only make sense with a configuration in progress.
 * Without one, send the user to the entry point of the flow.
 */
export function RequireDraft() {
  const { draft } = useConfigurator();

  if (!draft) {
    return <Navigate to={ROUTES.newConfiguration} replace />;
  }

  return <Outlet />;
}
