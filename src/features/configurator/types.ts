import type { StepId } from "@/features/configurator/steps";
import type { ConfigState } from "@/features/configurator/configTypes";

export type ProjectType =
  | "web-app"
  | "marketing-site"
  | "mobile-app"
  | "design-system";

export type Platform = "web" | "ios" | "android" | "desktop";

export const PROJECT_TYPES: Array<{ value: ProjectType; label: string }> = [
  { value: "web-app", label: "Web application" },
  { value: "marketing-site", label: "Marketing site" },
  { value: "mobile-app", label: "Mobile application" },
  { value: "design-system", label: "Design system" },
];

export const PLATFORMS: Array<{ value: Platform; label: string }> = [
  { value: "web", label: "Web" },
  { value: "ios", label: "iOS" },
  { value: "android", label: "Android" },
  { value: "desktop", label: "Desktop" },
];

export interface ConfigurationMeta {
  name: string;
  description: string;
  projectType: ProjectType;
  platforms: Platform[];
}

/**
 * A selection is stored as a plain option id per step. Option catalogues are
 * deliberately not modelled yet — that lands with the real design variants.
 */
export type Selections = Partial<Record<StepId, string>>;

export type ConfigurationStatus = "draft" | "completed";

export interface Configuration {
  id: string;
  meta: ConfigurationMeta;
  selections: Selections;
  status: ConfigurationStatus;
  createdAt: string;
  updatedAt: string;
  /** Full design-preference snapshot captured when the project is saved. */
  config: ConfigState;
}

export const EMPTY_META: ConfigurationMeta = {
  name: "",
  description: "",
  projectType: "web-app",
  platforms: ["web"],
};
