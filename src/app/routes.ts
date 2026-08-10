/**
 * Single source of truth for URLs. Import these instead of writing path
 * strings inline so routes can be renamed in one place.
 */
export const ROUTES = {
  dashboard: "/",
  newConfiguration: "/configurations/new",
  wizard: "/wizard",
  wizardStep: (stepId: string) => `/wizard/${stepId}`,
  review: "/review",
  report: "/report",
} as const;

export type RouteLabel =
  | "Dashboard"
  | "New Configuration"
  | "Design Wizard"
  | "Review"
  | "Final Report";
