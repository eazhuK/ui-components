import type { ReactNode } from "react";
import { AccordionSpecimen } from "@/components/preview/feedback/AccordionSpecimen";
import { AlertSpecimen } from "@/components/preview/feedback/AlertSpecimen";
import { DrawerSpecimen } from "@/components/preview/feedback/DrawerSpecimen";
import { LoadingSpecimen } from "@/components/preview/feedback/LoadingSpecimen";
import { ModalSpecimen } from "@/components/preview/feedback/ModalSpecimen";
import { ProgressSpecimen } from "@/components/preview/feedback/ProgressSpecimen";
import { ToastSpecimen } from "@/components/preview/feedback/ToastSpecimen";
import { TooltipSpecimen } from "@/components/preview/feedback/TooltipSpecimen";
import {
  ACCORDION_COMPONENT_ID,
  ACCORDION_VARIANTS,
} from "@/features/variants/data/feedback/accordionVariants";
import {
  ALERT_COMPONENT_ID,
  ALERT_VARIANTS,
} from "@/features/variants/data/feedback/alertVariants";
import {
  DRAWER_COMPONENT_ID,
  DRAWER_VARIANTS,
} from "@/features/variants/data/feedback/drawerVariants";
import {
  LOADING_COMPONENT_ID,
  LOADING_VARIANTS,
} from "@/features/variants/data/feedback/loadingVariants";
import {
  MODAL_COMPONENT_ID,
  MODAL_VARIANTS,
} from "@/features/variants/data/feedback/modalVariants";
import {
  PROGRESS_COMPONENT_ID,
  PROGRESS_VARIANTS,
} from "@/features/variants/data/feedback/progressVariants";
import {
  TOAST_COMPONENT_ID,
  TOAST_VARIANTS,
} from "@/features/variants/data/feedback/toastVariants";
import {
  TOOLTIP_COMPONENT_ID,
  TOOLTIP_VARIANTS,
} from "@/features/variants/data/feedback/tooltipVariants";
import {
  FEEDBACK_GROUP,
  type FeedbackVariant,
} from "@/features/variants/data/feedback/types";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * The eight feedback and overlay sections, each a projection of its catalogue in
 * `./data/feedback` onto the specimen that knows how to draw it.
 *
 * Identical in shape to `formControlVariants` and `navigationVariants`: no
 * config lists an option by hand, so adding, reordering or retiring a variant is
 * a change to one data file and the page, the grid, the card, the selection
 * state and the report all follow without edits.
 *
 * The overlays are the only place this category needed a rule of its own: modal
 * and drawer previews are drawn inside a bounded miniature viewport rather than
 * with real overlay mechanics, so a card can never take the configurator over.
 * See `@/components/preview/feedback/chrome`.
 */

/** Turns a catalogue into a page config by pairing each spec with its renderer. */
function feedbackConfig<TSpec>(
  section: Omit<ComponentVariantConfig, "variants" | "group">,
  variants: FeedbackVariant<TSpec>[],
  render: (spec: TSpec) => ReactNode,
): ComponentVariantConfig {
  return {
    ...section,
    group: FEEDBACK_GROUP,
    variants: variants.map((variant) => ({
      id: variant.id,
      title: variant.name,
      description: variant.description,
      tags: variant.tags,
      preview: render(variant.spec),
    })),
  };
}

const ALERT_CONFIG = feedbackConfig(
  {
    id: ALERT_COMPONENT_ID,
    title: "Alert",
    description:
      "The in-page message that stays until it is dealt with. Ten treatments of the same warning, from a hairline to a fully filled box.",
    guidance:
      "Every card carries the same warning in the same colour on purpose — what is being chosen is loudness, not hue. Judge them at the density you actually ship: a treatment that works alone can be unreadable when three stack on one screen.",
    commentPlaceholder:
      "e.g. tinted banners for warnings, solid fill reserved for outages.",
  },
  ALERT_VARIANTS,
  (spec) => <AlertSpecimen spec={spec} />,
);

const TOAST_CONFIG = feedbackConfig(
  {
    id: TOAST_COMPONENT_ID,
    title: "Toast",
    description:
      "The message that arrives unasked and leaves on its own. Each card shows the toast inside a viewport, because where it lands is half the decision.",
    guidance:
      "Ask what happens when three arrive at once, and whether anything in the toast is the only way to undo an action. If it is, the toast needs a timer the user can see — or it should not be a toast at all.",
    commentPlaceholder:
      "e.g. bottom-centre on mobile, top-right on desktop, never more than three at once.",
  },
  TOAST_VARIANTS,
  (spec) => <ToastSpecimen spec={spec} />,
);

const MODAL_CONFIG = feedbackConfig(
  {
    id: MODAL_COMPONENT_ID,
    title: "Modal",
    description:
      "The dialog that stops everything until it is answered. All ten ask the same question, and differ in how much ceremony they bring to it.",
    guidance:
      "Previews are shown inside a miniature viewport rather than opened for real, so you can compare all ten at once. Pick for your longest dialog, not your shortest: the divided and wide variants exist for the ones a compact box cannot hold.",
    commentPlaceholder:
      "e.g. centred with a dim scrim, destructive actions always in the error colour.",
  },
  MODAL_VARIANTS,
  (spec) => <ModalSpecimen spec={spec} />,
);

const DRAWER_CONFIG = feedbackConfig(
  {
    id: DRAWER_COMPONENT_ID,
    title: "Drawer",
    description:
      "The panel that slides in from an edge and leaves the page behind it. Which edge, how much width, and what happens to what it covers.",
    guidance:
      "Shown in the same miniature viewport as the modals. The real question is whether the page behind stays useful: if the user has to read it while the drawer is open, only the push and no-scrim variants will do.",
    commentPlaceholder:
      "e.g. right-hand overlay for record detail, left drawer for navigation on mobile.",
  },
  DRAWER_VARIANTS,
  (spec) => <DrawerSpecimen spec={spec} />,
);

const TOOLTIP_CONFIG = feedbackConfig(
  {
    id: TOOLTIP_COMPONENT_ID,
    title: "Tooltip",
    description:
      "The label that explains a control without taking space until it is asked for. Every card shows the tip attached to the same trigger.",
    guidance:
      "Anything that has to be read to complete a task does not belong in a tooltip — it is invisible on touch and to most assistive technology. Judge the rich and wide variants as popovers, and make them dismissible if you pick one.",
    commentPlaceholder:
      "e.g. dark tips with an arrow, no tooltip ever carries required information.",
  },
  TOOLTIP_VARIANTS,
  (spec) => <TooltipSpecimen spec={spec} />,
);

const ACCORDION_CONFIG = feedbackConfig(
  {
    id: ACCORDION_COMPONENT_ID,
    title: "Accordion",
    description:
      "Content folded away until it is wanted. Ten framings of the same two questions, with the same one open in every card.",
    guidance:
      "Count how many items your longest set has. The card and numbered variants are handsome at four and exhausting at twenty, where the flush and compact rows are the only ones that stay readable.",
    commentPlaceholder:
      "e.g. flush rows with a chevron, one item open at a time.",
  },
  ACCORDION_VARIANTS,
  (spec) => <AccordionSpecimen spec={spec} />,
);

const LOADING_CONFIG = feedbackConfig(
  {
    id: LOADING_COMPONENT_ID,
    title: "Loading",
    description:
      "What the interface shows while it has nothing to show: spinners and bars that admit the wait, or placeholders that pretend it is nearly over.",
    guidance:
      "Placeholders only pay off where the layout is genuinely predictable — a skeleton of the wrong shape is worse than a spinner. For anything over about ten seconds, prefer a variant that can carry a label saying what is happening.",
    commentPlaceholder:
      "e.g. skeletons for lists, spinner with a label for anything slower than a second.",
  },
  LOADING_VARIANTS,
  (spec) => <LoadingSpecimen spec={spec} />,
);

const PROGRESS_CONFIG = feedbackConfig(
  {
    id: PROGRESS_COMPONENT_ID,
    title: "Progress",
    description:
      "A measured amount drawn as a shape. Every card is 68% through the same import, as a rail, an arc, blocks, milestones or a meter.",
    guidance:
      "Only pick from here if you can actually measure the work — a determinate bar that stalls at 90% costs more trust than a spinner ever would. If the amount is a quota rather than a task, the meter is the only honest entry.",
    commentPlaceholder:
      "e.g. labelled bar with counts, ring in dashboard tiles, meter for plan usage.",
  },
  PROGRESS_VARIANTS,
  (spec) => <ProgressSpecimen spec={spec} />,
);

/**
 * In escalation order: the messages the system sends, then the surfaces it
 * interrupts with, then the ones it uses to explain and to wait.
 */
export const FEEDBACK_CONFIGS: ComponentVariantConfig[] = [
  ALERT_CONFIG,
  TOAST_CONFIG,
  MODAL_CONFIG,
  DRAWER_CONFIG,
  TOOLTIP_CONFIG,
  ACCORDION_CONFIG,
  LOADING_CONFIG,
  PROGRESS_CONFIG,
];
