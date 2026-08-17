import type { ComponentType, SVGProps } from "react";
import { ROUTES } from "@/app/routes";
import {
  DashboardIcon,
  PlusIcon,
  ReportIcon,
  ReviewIcon,
  SparkIcon,
  WandIcon,
} from "@/components/ui/icons";

export interface NavItemConfig {
  label: string;
  to: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Route only makes sense once a configuration is in progress. */
  requiresDraft?: boolean;
  /** Match nested paths as active too (e.g. /wizard/color). */
  matchNested?: boolean;
}

export interface NavSectionConfig {
  title: string;
  items: NavItemConfig[];
}

export const NAV_SECTIONS: NavSectionConfig[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", to: ROUTES.dashboard, icon: DashboardIcon }],
  },
  {
    title: "Configure",
    items: [
      {
        label: "New Configuration",
        to: ROUTES.newConfiguration,
        icon: PlusIcon,
      },
      {
        label: "Design Wizard",
        to: ROUTES.wizard,
        icon: WandIcon,
        requiresDraft: true,
        matchNested: true,
      },
      {
        label: "Component Variants",
        to: ROUTES.components,
        icon: SparkIcon,
        matchNested: true,
      },
    ],
  },
  {
    title: "Deliverables",
    items: [
      // Both read the persisted configuration rather than the wizard draft, so
      // they stay reachable after a refresh.
      { label: "Review", to: ROUTES.review, icon: ReviewIcon },
      { label: "Final Report", to: ROUTES.report, icon: ReportIcon },
    ],
  },
];
