import type {
  AccentEdge,
  Anchor,
  DensityToken,
  FeedbackVariant,
  RadiusToken,
  ShadowToken,
  StatusEmphasis,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Toast catalogue — the message that appears without being asked for and leaves
 * on its own.
 *
 * Every entry confirms the same thing about the same invoice, and every preview
 * shows the toast *in* a viewport rather than on its own, because where a toast
 * lands is half the decision: a bottom-centre pill and a top-right card behave
 * differently on a phone, next to a form, and when three arrive at once.
 */

export const TOAST_COMPONENT_ID = "toast";

export interface ToastSpec {
  tone: StatusTone;
  emphasis: StatusEmphasis;
  /** Corner or edge of the viewport the toast lands on. */
  anchor: Anchor;
  radius?: RadiusToken;
  shadow?: ShadowToken;
  density?: DensityToken;
  edge?: AccentEdge;
  icon?: boolean;
  /** Draws the icon in a filled holder rather than bare. */
  badge?: boolean;
  title?: boolean;
  /** A single inline action, e.g. "Undo". */
  action?: boolean;
  dismissible?: boolean;
  /** A rail showing how much of the auto-dismiss timer is left. */
  timer?: boolean;
  /** Two older toasts stacked behind the newest one. */
  stacked?: boolean;
  /** Spans the viewport width instead of hugging its content. */
  wide?: boolean;
}

export const TOAST_VARIANTS: FeedbackVariant<ToastSpec>[] = [
  {
    id: "dark-pill",
    name: "Dark Pill",
    description:
      "A dark capsule at the bottom of the screen with one action. Palette-independent, reads on any page, and the pattern people already know from mobile.",
    tags: ["default", "mobile"],
    spec: {
      tone: "success",
      emphasis: "inverted",
      anchor: "bottom",
      radius: "pill",
      shadow: "raised",
      icon: true,
      action: true,
    },
  },
  {
    id: "surface-card",
    name: "Surface Card",
    description:
      "A shadowed card in the top-right corner with a title, a line of detail and a close control. The desktop default.",
    tags: ["desktop", "titled"],
    spec: {
      tone: "success",
      emphasis: "surface",
      anchor: "top-right",
      shadow: "raised",
      icon: true,
      title: true,
      dismissible: true,
    },
  },
  {
    id: "accent-edge",
    name: "Accent Edge",
    description:
      "A neutral card carrying its status on a coloured left edge. Keeps a queue of mixed statuses readable without three different fills.",
    tags: ["status edge", "queue"],
    spec: {
      tone: "success",
      emphasis: "surface",
      anchor: "bottom-right",
      shadow: "soft",
      edge: "left",
      icon: true,
      title: true,
    },
  },
  {
    id: "timed-rail",
    name: "Timed Rail",
    description:
      "A rail along the bottom draining as the toast times out, so the dismissal is visible rather than sudden. Costs an animation to build.",
    tags: ["timer", "predictable"],
    spec: {
      tone: "success",
      emphasis: "surface",
      anchor: "top-right",
      shadow: "raised",
      icon: true,
      title: true,
      timer: true,
    },
  },
  {
    id: "stacked-queue",
    name: "Stacked Queue",
    description:
      "The newest toast in front, older ones peeking out behind it. The honest answer to what happens when three notifications arrive together.",
    tags: ["multiple", "queue"],
    spec: {
      tone: "success",
      emphasis: "surface",
      anchor: "bottom-right",
      shadow: "raised",
      icon: true,
      title: true,
      stacked: true,
    },
  },
  {
    id: "action-undo",
    name: "Action First",
    description:
      "One line of text and one prominent action. Built for reversible operations, where the toast is the only chance to undo.",
    tags: ["undo", "one line"],
    spec: {
      tone: "success",
      emphasis: "surface",
      anchor: "bottom",
      shadow: "raised",
      radius: "rounded",
      icon: true,
      action: true,
    },
  },
  {
    id: "solid-tone",
    name: "Solid Tone",
    description:
      "The whole toast in the status colour. Unmissable, and it makes errors and confirmations tell apart from across the room.",
    tags: ["high contrast", "status led"],
    spec: {
      tone: "success",
      emphasis: "solid",
      anchor: "top-right",
      shadow: "raised",
      icon: true,
      title: true,
      dismissible: true,
    },
  },
  {
    id: "badged-icon",
    name: "Badged Icon",
    description:
      "A filled circular status badge beside the message. Gives the toast a fixed anchor point so a stack of them lines up on the icon.",
    tags: ["badge", "aligned"],
    spec: {
      tone: "success",
      emphasis: "surface",
      anchor: "top-right",
      shadow: "raised",
      radius: "rounded",
      icon: true,
      badge: true,
      title: true,
    },
  },
  {
    id: "minimal-line",
    name: "Minimal Line",
    description:
      "Text, a hairline and nothing else — no icon, no title, no shadow. The least interruptive confirmation that is still visible.",
    tags: ["minimal", "quiet"],
    spec: {
      tone: "neutral",
      emphasis: "surface",
      anchor: "top",
      radius: "rounded",
      density: "compact",
    },
  },
  {
    id: "wide-banner",
    name: "Wide Banner",
    description:
      "A full-width tinted strip across the top of the viewport. Behaves like an alert but leaves on its own, so it suits page-level results.",
    tags: ["full width", "page level"],
    spec: {
      tone: "success",
      emphasis: "soft",
      anchor: "top",
      icon: true,
      title: true,
      dismissible: true,
      wide: true,
    },
  },
];
