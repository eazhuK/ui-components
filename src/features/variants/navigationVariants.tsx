import type { ReactNode } from "react";
import { BreadcrumbSpecimen } from "@/components/preview/navigation/BreadcrumbSpecimen";
import { NavbarSpecimen } from "@/components/preview/navigation/NavbarSpecimen";
import { PaginationSpecimen } from "@/components/preview/navigation/PaginationSpecimen";
import { SidebarSpecimen } from "@/components/preview/navigation/SidebarSpecimen";
import { StepperSpecimen } from "@/components/preview/navigation/StepperSpecimen";
import { TabsSpecimen } from "@/components/preview/navigation/TabsSpecimen";
import {
  BREADCRUMB_COMPONENT_ID,
  BREADCRUMB_VARIANTS,
} from "@/features/variants/data/navigation/breadcrumbVariants";
import {
  NAVBAR_COMPONENT_ID,
  NAVBAR_VARIANTS,
} from "@/features/variants/data/navigation/navbarVariants";
import {
  PAGINATION_COMPONENT_ID,
  PAGINATION_VARIANTS,
} from "@/features/variants/data/navigation/paginationVariants";
import {
  SIDEBAR_COMPONENT_ID,
  SIDEBAR_VARIANTS,
} from "@/features/variants/data/navigation/sidebarVariants";
import {
  STEPPER_COMPONENT_ID,
  STEPPER_VARIANTS,
} from "@/features/variants/data/navigation/stepperVariants";
import {
  TABS_COMPONENT_ID,
  TABS_VARIANTS,
} from "@/features/variants/data/navigation/tabsVariants";
import {
  NAVIGATION_GROUP,
  type NavigationVariant,
} from "@/features/variants/data/navigation/types";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * The six navigation sections, each a projection of its catalogue in
 * `./data/navigation` onto the specimen that knows how to draw it.
 *
 * Identical in shape to `formControlVariants`: no config lists an option by
 * hand, so adding, reordering or retiring a variant is a change to one data file
 * and the page, the grid, the card, the selection state and the report all
 * follow without edits.
 */

/** Turns a catalogue into a page config by pairing each spec with its renderer. */
function navigationConfig<TSpec>(
  section: Omit<ComponentVariantConfig, "variants" | "group">,
  variants: NavigationVariant<TSpec>[],
  render: (spec: TSpec) => ReactNode,
): ComponentVariantConfig {
  return {
    ...section,
    group: NAVIGATION_GROUP,
    variants: variants.map((variant) => ({
      id: variant.id,
      title: variant.name,
      description: variant.description,
      tags: variant.tags,
      preview: render(variant.spec),
    })),
  };
}

const NAVBAR_CONFIG = navigationConfig(
  {
    id: NAVBAR_COMPONENT_ID,
    title: "Navbar",
    description:
      "The top bar: where the wordmark sits, whether the links are one row, two rows or behind a menu, and how the current section is marked.",
    guidance:
      "Every card shows the same three destinations, so judge structure and emphasis rather than wording. Count your real top-level sections first — the collapsed and mega variants exist for the cases the plain row cannot hold.",
    commentPlaceholder:
      "e.g. keep the bar white with a hairline rule, and never more than five top-level links.",
  },
  NAVBAR_VARIANTS,
  (spec) => <NavbarSpecimen spec={spec} />,
);

const SIDEBAR_CONFIG = navigationConfig(
  {
    id: SIDEBAR_COMPONENT_ID,
    title: "Sidebar",
    description:
      "The persistent side navigation: how much width it takes, how much of the hierarchy it shows, and what it does with the account.",
    guidance:
      "This is the one component on screen all day, so weigh the width it costs the content. If your product has more than about eight destinations, judge the grouped and tree variants hardest.",
    commentPlaceholder:
      "e.g. icons plus labels, grouped under headings, collapsible to a rail.",
  },
  SIDEBAR_VARIANTS,
  (spec) => <SidebarSpecimen spec={spec} />,
);

const TABS_CONFIG = navigationConfig(
  {
    id: TABS_COMPONENT_ID,
    title: "Tabs",
    description:
      "Switching a view in place. Each card shows the same three tabs above the same panel, so the question is how clearly the strip owns its content.",
    guidance:
      "Tabs fail when they are mistaken for filters or for page navigation. Prefer the treatments that visibly attach the strip to the panel, and check the scrollable variant if any surface has more than five tabs.",
    commentPlaceholder:
      "e.g. underline for page-level tabs, segmented track only for filters.",
  },
  TABS_VARIANTS,
  (spec) => <TabsSpecimen spec={spec} />,
);

const BREADCRUMB_CONFIG = navigationConfig(
  {
    id: BREADCRUMB_COMPONENT_ID,
    title: "Breadcrumb",
    description:
      "Where you are and how to get back up. Ten treatments of the same position in the same hierarchy, from a full trail to a single back link.",
    guidance:
      "Pick for your deepest page, not your shallowest. Anything past three levels needs the collapsed variant; anything mostly reached from search may only need the back link.",
    commentPlaceholder:
      "e.g. chevrons, collapse the middle past three levels, current page never a link.",
  },
  BREADCRUMB_VARIANTS,
  (spec) => <BreadcrumbSpecimen spec={spec} />,
);

const PAGINATION_CONFIG = navigationConfig(
  {
    id: PAGINATION_COMPONENT_ID,
    title: "Pagination",
    description:
      "Moving through a long list. Every card is on page three of the same 480 records — including the ones that replace pages with a button or a scroll.",
    guidance:
      "Ask whether a user ever has to return to a result or send it to someone. If they do, infinite scroll and load-more are the wrong family however good they feel.",
    commentPlaceholder:
      "e.g. numbered pagination in tables, load more in feeds, always show the range.",
  },
  PAGINATION_VARIANTS,
  (spec) => <PaginationSpecimen spec={spec} />,
);

const STEPPER_CONFIG = navigationConfig(
  {
    id: STEPPER_COMPONENT_ID,
    title: "Stepper",
    description:
      "Progress through a multi-step flow. All ten are two steps into the same four, and differ in how much they promise about the steps still to come.",
    guidance:
      "A stepper that names every step cannot later add one quietly. If your flow branches or varies in length, favour the bar and compact variants over the numbered rail.",
    commentPlaceholder:
      "e.g. numbered rail for checkout, compact inline on mobile, tick completed steps.",
  },
  STEPPER_VARIANTS,
  (spec) => <StepperSpecimen spec={spec} />,
);

/** In navigation order: outer chrome first, then in-page, then progress. */
export const NAVIGATION_CONFIGS: ComponentVariantConfig[] = [
  NAVBAR_CONFIG,
  SIDEBAR_CONFIG,
  TABS_CONFIG,
  BREADCRUMB_CONFIG,
  PAGINATION_CONFIG,
  STEPPER_CONFIG,
];
