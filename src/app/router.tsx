import { Navigate, createBrowserRouter } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { RequireDraft } from "@/app/guards";
import { AppShell } from "@/layouts/AppShell";
import { WizardLayout } from "@/layouts/WizardLayout";
import Dashboard from "@/pages/Dashboard";
import NewConfiguration from "@/pages/NewConfiguration";
import DesignWizardStep from "@/pages/DesignWizardStep";
import ComponentVariants from "@/pages/ComponentVariants";
import Review from "@/pages/Review";
import FinalReport from "@/pages/FinalReport";
import NotFound from "@/pages/NotFound";
import { FIRST_STEP_ID } from "@/features/configurator/steps";
import { FIRST_COMPONENT_ID } from "@/features/variants/componentCatalog";

/**
 * Route tree. `handle.label` feeds the top bar breadcrumb, so route naming
 * lives here rather than being duplicated in the layout.
 */
export const router = createBrowserRouter([
  {
    path: ROUTES.dashboard,
    element: <AppShell />,
    children: [
      { index: true, element: <Dashboard />, handle: { label: "Dashboard" } },
      {
        path: "configurations/new",
        element: <NewConfiguration />,
        handle: { label: "New Configuration" },
      },
      {
        // Variant selection reads the configuration store directly, so it needs
        // no draft and sits outside the wizard guard.
        path: "components",
        handle: { label: "Component Variants" },
        children: [
          {
            index: true,
            element: (
              <Navigate to={ROUTES.component(FIRST_COMPONENT_ID)} replace />
            ),
          },
          { path: ":componentId", element: <ComponentVariants /> },
        ],
      },
      {
        element: <RequireDraft />,
        children: [
          {
            path: "wizard",
            element: <WizardLayout />,
            handle: { label: "Design Wizard" },
            children: [
              {
                index: true,
                element: (
                  <Navigate to={ROUTES.wizardStep(FIRST_STEP_ID)} replace />
                ),
              },
              { path: ":stepId", element: <DesignWizardStep /> },
            ],
          },
        ],
      },
      {
        // Review and the report read the configuration store, which is restored
        // from localStorage on load — so they stand on their own, with no wizard
        // draft required.
        path: "review",
        element: <Review />,
        handle: { label: "Review" },
      },
      {
        path: "report",
        element: <FinalReport />,
        handle: { label: "Final Report" },
      },
      { path: "*", element: <NotFound />, handle: { label: "Not found" } },
    ],
  },
]);
