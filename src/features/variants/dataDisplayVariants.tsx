import type { ReactNode } from "react";
import { AvatarSpecimen } from "@/components/preview/dataDisplay/AvatarSpecimen";
import { BadgeSpecimen } from "@/components/preview/dataDisplay/BadgeSpecimen";
import { CardSpecimen } from "@/components/preview/dataDisplay/CardSpecimen";
import { EmptyStateSpecimen } from "@/components/preview/dataDisplay/EmptyStateSpecimen";
import { ListSpecimen } from "@/components/preview/dataDisplay/ListSpecimen";
import { MetricSpecimen } from "@/components/preview/dataDisplay/MetricSpecimen";
import { TableSpecimen } from "@/components/preview/dataDisplay/TableSpecimen";
import {
  AVATAR_COMPONENT_ID,
  AVATAR_VARIANTS,
} from "@/features/variants/data/dataDisplay/avatarVariants";
import {
  BADGE_COMPONENT_ID,
  BADGE_VARIANTS,
} from "@/features/variants/data/dataDisplay/badgeVariants";
import {
  CARD_COMPONENT_ID,
  CARD_VARIANTS,
} from "@/features/variants/data/dataDisplay/cardVariants";
import {
  EMPTY_STATE_COMPONENT_ID,
  EMPTY_STATE_VARIANTS,
} from "@/features/variants/data/dataDisplay/emptyStateVariants";
import {
  LIST_COMPONENT_ID,
  LIST_VARIANTS,
} from "@/features/variants/data/dataDisplay/listVariants";
import {
  METRIC_COMPONENT_ID,
  METRIC_VARIANTS,
} from "@/features/variants/data/dataDisplay/metricVariants";
import {
  TABLE_COMPONENT_ID,
  TABLE_VARIANTS,
} from "@/features/variants/data/dataDisplay/tableVariants";
import {
  DATA_DISPLAY_GROUP,
  type DataDisplayVariant,
} from "@/features/variants/data/dataDisplay/types";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * The seven data-display sections, each a projection of its catalogue in
 * `./data/dataDisplay` onto the specimen that knows how to draw it.
 *
 * Identical in shape to `formControlVariants` and `navigationVariants`: no config
 * lists an option by hand, so adding, reordering or retiring a variant is a
 * change to one data file and the page, the grid, the card, the selection state
 * and the report all follow without edits.
 */

/** Turns a catalogue into a page config by pairing each spec with its renderer. */
function dataDisplayConfig<TSpec>(
  section: Omit<ComponentVariantConfig, "variants" | "group">,
  variants: DataDisplayVariant<TSpec>[],
  render: (spec: TSpec) => ReactNode,
): ComponentVariantConfig {
  return {
    ...section,
    group: DATA_DISPLAY_GROUP,
    variants: variants.map((variant) => ({
      id: variant.id,
      title: variant.name,
      description: variant.description,
      tags: variant.tags,
      preview: render(variant.spec),
    })),
  };
}

const TABLE_CONFIG = dataDisplayConfig(
  {
    id: TABLE_COMPONENT_ID,
    title: "Table",
    description:
      "The ten options here are capability levels, not skins: the same five invoices shown by a plain read-only table, then by each capability a table can gain, up to a full data grid.",
    guidance:
      "Read this page as a budget. Sorting is nearly free; selection costs a column and a bulk-action bar; the advanced grid is a component in its own right. Pick the lowest level that covers how your team actually works, and treat the grid as a decision about the product, not about styling.",
    commentPlaceholder:
      "e.g. striped rows, sortable everywhere, selection only on the invoices table.",
  },
  TABLE_VARIANTS,
  (spec) => <TableSpecimen spec={spec} />,
);

const CARD_CONFIG = dataDisplayConfig(
  {
    id: CARD_COMPONENT_ID,
    title: "Card",
    description:
      "How grouped content is framed: border or shadow, media or none, and where the actions live. Every card holds the same invoice so only the framing differs.",
    guidance:
      "Judge each one as twenty of them on a single screen, not as the one in front of you. Shadows that look refined alone turn into noise in a grid, and any variant with media commits you to supplying real images.",
    commentPlaceholder:
      "e.g. borders over shadows, never both, and actions in a footer bar.",
  },
  CARD_VARIANTS,
  (spec) => <CardSpecimen spec={spec} />,
);

const LIST_CONFIG = dataDisplayConfig(
  {
    id: LIST_COMPONENT_ID,
    title: "List",
    description:
      "What a table becomes when the columns stop earning their keep. Ten row treatments over the same three records, differing in what leads the row and how much it says.",
    guidance:
      "The leading element is the real decision — it buys scanning speed and costs horizontal room. Check every option against your longest client name, and remember a two-line row that reads well at three records has to survive thirty.",
    commentPlaceholder:
      "e.g. avatar plus two lines, hairline dividers, value on the right.",
  },
  LIST_VARIANTS,
  (spec) => <ListSpecimen spec={spec} />,
);

const BADGE_CONFIG = dataDisplayConfig(
  {
    id: BADGE_COMPONENT_ID,
    title: "Badge",
    description:
      "The smallest carrier of meaning in the product. Each card shows the whole status set — paid, pending, overdue, draft — because a badge style has to hold all four at once.",
    guidance:
      "Look at the amber and the neutral, not the green: those are where fills fail. If any status in your product will ever be read in print or by someone who cannot rely on colour, weigh the dot and icon variants hardest.",
    commentPlaceholder:
      "e.g. soft pills for status, solid only for counts, always with a dot.",
  },
  BADGE_VARIANTS,
  (spec) => <BadgeSpecimen spec={spec} />,
);

const AVATAR_CONFIG = dataDisplayConfig(
  {
    id: AVATAR_COMPONENT_ID,
    title: "Avatar",
    description:
      "How people and accounts are pictured. Most cards show four at once, because an avatar style is judged on whether a set of them is still distinguishable.",
    guidance:
      "Decide first whether you will ever have photographs. If not, the initials variants are the whole shortlist, and the per-person tint is what makes them scannable. Check the smallest size in the scale card — that is your table cell.",
    commentPlaceholder:
      "e.g. circular initials tinted per person, ring only where they overlap.",
  },
  AVATAR_VARIANTS,
  (spec) => <AvatarSpecimen spec={spec} />,
);

const EMPTY_STATE_CONFIG = dataDisplayConfig(
  {
    id: EMPTY_STATE_COMPONENT_ID,
    title: "Empty State",
    description:
      "Empty is five different situations — nothing yet, nothing matching, nothing loaded, nothing permitted, nothing set up — and each card is drawn with the words its own case needs.",
    guidance:
      "One generic “No data” makes recoverable situations look like faults, so choose a framing you are happy to apply to all five cases. The no-results and error variants are the two worth arguing about: both must make clear that nothing has been lost.",
    commentPlaceholder:
      "e.g. centred icon in a circle, one action, always name what failed.",
  },
  EMPTY_STATE_VARIANTS,
  (spec) => <EmptyStateSpecimen spec={spec} />,
);

const METRIC_CONFIG = dataDisplayConfig(
  {
    id: METRIC_COMPONENT_ID,
    title: "Dashboard Metric Widget",
    description:
      "One number and the promises made about it. All ten show the same figure — £48.2k outstanding, up 12.4% — with a different amount of supporting data.",
    guidance:
      "Every extra here is a data requirement: a sparkline needs history per tile, a gauge needs a real target, a delta needs last period. Pick what you can compute for every metric, not just the flagship one, and let exactly one figure be the hero.",
    commentPlaceholder:
      "e.g. value plus change chip as standard, sparkline only where history exists.",
  },
  METRIC_VARIANTS,
  (spec) => <MetricSpecimen spec={spec} />,
);

/**
 * In reading order: the containers that hold many records first, then the
 * fragments that live inside them, then the two special cases — the screen with
 * no records at all, and the single figure that summarises them.
 */
export const DATA_DISPLAY_CONFIGS: ComponentVariantConfig[] = [
  TABLE_CONFIG,
  CARD_CONFIG,
  LIST_CONFIG,
  BADGE_CONFIG,
  AVATAR_CONFIG,
  EMPTY_STATE_CONFIG,
  METRIC_CONFIG,
];
