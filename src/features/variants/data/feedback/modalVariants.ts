import type {
  Anchor,
  FeedbackVariant,
  RadiusToken,
  Scrim,
  ShadowToken,
  StatusTone,
} from "@/features/variants/data/feedback/types";

/**
 * Modal catalogue — the dialog that stops everything until it is answered.
 *
 * Every entry asks the same question about the same invoice, so what differs is
 * how much ceremony the dialog brings to it: how big it is, where it sits, what
 * the backdrop does to the page, and whether the actions are a quiet pair in the
 * corner or a full-width commitment.
 *
 * Nothing here describes overlay *mechanics*. A preview is drawn inside a
 * bounded miniature viewport — see `ViewportStage` — so a modal card can never
 * take over the configurator it is being chosen in.
 */

export const MODAL_COMPONENT_ID = "modal";

export type ModalSize = "sm" | "md" | "lg";

export type ModalHeader =
  /** Title and subtitle carried by the body instead. */
  | "none"
  /** Title, subtitle and close on the panel's own surface. */
  | "plain"
  /** The same, on a tinted band. */
  | "tinted"
  /** A status badge above or beside the title. */
  | "icon"
  /** A full-bleed image band across the top. */
  | "media";

export type ModalFooter =
  | "none"
  /** Cancel then confirm, aligned right. */
  | "right"
  /** A tertiary action on the left, the pair on the right. */
  | "split"
  /** Full-width buttons stacked, confirm first. */
  | "stacked"
  /** One full-width primary action. */
  | "full";

export interface ModalSpec {
  tone: StatusTone;
  size: ModalSize;
  /** Where the panel sits in the viewport. `bottom` is the sheet. */
  anchor: Anchor;
  scrim: Scrim;
  header: ModalHeader;
  footer: ModalFooter;
  radius?: RadiusToken;
  shadow?: ShadowToken;
  /** Rules separating the header and footer from the body. */
  dividers?: boolean;
  /** Drops the panel's own outline, leaving depth to carry the edge. */
  borderless?: boolean;
  close?: boolean;
  /** Centres the content column, status icon on top. */
  centered?: boolean;
  /** The drag handle a sheet is grabbed by. */
  grabber?: boolean;
  /** A summary rail alongside the body. */
  sideRail?: boolean;
  /** Uses the delete phrasing and draws the confirm action in the error tone. */
  destructive?: boolean;
  /** Spans the full viewport width — the mobile full-screen dialog. */
  fullBleed?: boolean;
}

export const MODAL_VARIANTS: FeedbackVariant<ModalSpec>[] = [
  {
    id: "centered-standard",
    name: "Centred Standard",
    description:
      "Title, body and a right-aligned pair of actions, centred behind a dim wash. The dialog everything else on this page is a deviation from.",
    tags: ["default", "familiar"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "center",
      scrim: "dim",
      header: "plain",
      footer: "right",
      shadow: "raised",
      close: true,
    },
  },
  {
    id: "compact-confirm",
    name: "Compact Confirm",
    description:
      "A small box with no header row: the question is the first thing in it. The right shape for a yes/no that does not need explaining.",
    tags: ["small", "confirm"],
    spec: {
      tone: "brand",
      size: "sm",
      anchor: "center",
      scrim: "dim",
      header: "none",
      footer: "right",
      shadow: "raised",
    },
  },
  {
    id: "destructive-icon",
    name: "Destructive Confirm",
    description:
      "A status badge over a centred question, a heavier backdrop and a confirm action in the error colour. Reserved for what cannot be undone.",
    tags: ["destructive", "centred"],
    spec: {
      tone: "error",
      size: "sm",
      anchor: "center",
      scrim: "dark",
      header: "icon",
      footer: "stacked",
      shadow: "raised",
      centered: true,
      destructive: true,
    },
  },
  {
    id: "divided-sections",
    name: "Divided Sections",
    description:
      "Rules under the header and above the footer, so the body can scroll between two fixed bands. The shape long dialogs eventually need.",
    tags: ["scrollable", "structured"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "center",
      scrim: "dim",
      header: "plain",
      footer: "split",
      shadow: "raised",
      dividers: true,
      close: true,
    },
  },
  {
    id: "tinted-header",
    name: "Tinted Header",
    description:
      "A coloured band carrying the title. Gives the dialog a clear top edge and lets a status be read before the sentence is.",
    tags: ["branded", "status led"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "center",
      scrim: "dim",
      header: "tinted",
      footer: "right",
      shadow: "raised",
      radius: "rounded",
      close: true,
    },
  },
  {
    id: "media-header",
    name: "Media Header",
    description:
      "A full-bleed band above the content. Suits onboarding and announcements, and is the wrong choice for anything the user is being asked to confirm.",
    tags: ["visual", "announcement"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "center",
      scrim: "dim",
      header: "media",
      footer: "right",
      shadow: "raised",
      radius: "rounded",
      close: true,
    },
  },
  {
    id: "bottom-sheet",
    name: "Bottom Sheet",
    description:
      "Rises from the bottom edge with a grab handle and one full-width action. The pattern a thumb can reach; the one to pick if mobile leads.",
    tags: ["mobile", "sheet"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "bottom",
      scrim: "dim",
      header: "plain",
      footer: "full",
      shadow: "raised",
      radius: "rounded",
      grabber: true,
      fullBleed: true,
    },
  },
  {
    id: "wide-summary",
    name: "Wide with Summary",
    description:
      "A wider panel with a summary rail beside the body, so the figures being confirmed are visible while the question is read.",
    tags: ["wide", "detail"],
    spec: {
      tone: "brand",
      size: "lg",
      anchor: "center",
      scrim: "dim",
      header: "plain",
      footer: "right",
      shadow: "raised",
      dividers: true,
      sideRail: true,
      close: true,
    },
  },
  {
    id: "blurred-float",
    name: "Blurred Backdrop",
    description:
      "The page blurs rather than dims, and the panel floats with no rule of its own. Soft and modern; it costs a backdrop filter to build.",
    tags: ["blur", "soft"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "center",
      scrim: "blur",
      header: "none",
      footer: "right",
      shadow: "raised",
      radius: "rounded",
      borderless: true,
      centered: true,
    },
  },
  {
    id: "top-anchored",
    name: "Top Anchored",
    description:
      "Drops from the top rather than centring, so it never moves as its content grows and never fights the on-screen keyboard.",
    tags: ["stable", "forms"],
    spec: {
      tone: "brand",
      size: "md",
      anchor: "top",
      scrim: "dim",
      header: "plain",
      footer: "split",
      shadow: "raised",
      dividers: true,
      close: true,
    },
  },
];
