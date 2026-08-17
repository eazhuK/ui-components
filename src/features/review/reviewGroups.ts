import { COMPONENT_CONFIGS } from "@/features/variants/componentCatalog";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * How the review page and the printable report organise the catalogue.
 *
 * The catalogue itself groups components for *navigation* ("Form controls",
 * "Data display"); a client reading a specification expects the six familiar
 * sections below instead. Rather than renaming groups across the variant data —
 * those strings are what the component pages already display — this module maps
 * catalogue groups onto report sections, so a new component joins the right
 * section by carrying a group name that is already listed here.
 */
export interface ReviewGroup {
  id: string;
  label: string;
  description: string;
  /**
   * Required sections are the ones every project has to answer for: the design
   * language itself, and the furniture that appears on every screen. Data
   * display and feedback depend on what the product actually does, so they are
   * reported but never block completion.
   */
  required: boolean;
  /** Catalogue `group` values that belong here. Matched loosely — see `matches`. */
  catalogGroups: string[];
}

export const REVIEW_GROUPS: ReviewGroup[] = [
  {
    id: "foundation",
    label: "Foundation",
    description:
      "Colour and type — the decisions every component below inherits.",
    required: true,
    catalogGroups: ["Foundation", "Foundations"],
  },
  {
    id: "brand",
    label: "Brand",
    description: "Logo lockups, tone and the identity the interface carries.",
    required: true,
    catalogGroups: ["Brand", "Brand & Identity", "Identity"],
  },
  {
    id: "forms",
    label: "Forms",
    description: "Inputs, controls and buttons — where the client does the work.",
    required: true,
    catalogGroups: ["Forms", "Form controls", "Inputs", "Actions"],
  },
  {
    id: "data-display",
    label: "Data Display",
    description: "Cards, tables and lists that present the product's content.",
    required: false,
    catalogGroups: ["Data Display", "Data display", "Data"],
  },
  {
    id: "navigation",
    label: "Navigation",
    description: "How people move between areas and understand where they are.",
    required: true,
    catalogGroups: ["Navigation", "Nav"],
  },
  {
    id: "feedback",
    label: "Feedback",
    description: "Alerts, toasts, modals and empty states — the system talking back.",
    required: false,
    catalogGroups: ["Feedback", "Overlays & feedback", "Overlays and feedback"],
  },
];

/** Case- and punctuation-insensitive, so "Data display" matches "Data Display". */
function normalise(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function matches(group: ReviewGroup, catalogGroup: string): boolean {
  const target = normalise(catalogGroup);

  return group.catalogGroups.some((entry) => normalise(entry) === target);
}

export interface ReviewGroupComponents {
  group: ReviewGroup;
  /** Catalogue order, so the report reads like the component navigation. */
  configs: ComponentVariantConfig[];
}

/**
 * Buckets the catalogue into the six sections, keeping every section — an empty
 * one is a real statement in a specification ("nothing was chosen here yet"),
 * not something to hide.
 *
 * A catalogue group that matches no section is appended as its own section
 * rather than dropped, so a component can never go missing from the report just
 * because this registry has not caught up with the catalogue.
 */
export function groupComponentConfigs(
  configs: ComponentVariantConfig[] = COMPONENT_CONFIGS,
): ReviewGroupComponents[] {
  const grouped: ReviewGroupComponents[] = REVIEW_GROUPS.map((group) => ({
    group,
    configs: configs.filter((config) => matches(group, config.group)),
  }));

  for (const config of configs) {
    const isPlaced = grouped.some((entry) =>
      entry.configs.some((placed) => placed.id === config.id),
    );

    if (isPlaced) continue;

    const existing = grouped.find((entry) => entry.group.label === config.group);

    if (existing) {
      existing.configs.push(config);
      continue;
    }

    grouped.push({
      group: {
        id: normalise(config.group) || "other",
        label: config.group,
        description: "Additional components captured for this project.",
        required: false,
        catalogGroups: [config.group],
      },
      configs: [config],
    });
  }

  return grouped;
}
