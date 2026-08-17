import type {
  DataDisplayVariant,
  RadiusToken,
} from "@/features/variants/data/dataDisplay/types";

/**
 * Avatar catalogue.
 *
 * Avatars are judged in company: four of them in a row, or one beside a name, is
 * what the product actually shows, so most variants here draw the whole team
 * rather than a single lonely circle. The shape and fill decisions matter more
 * than they look — an initials avatar that derives its own colour per person is
 * scannable at four, and a wall of identical brand-blue circles is not.
 *
 * `AvatarSpec` lives here but is shared: the table, list and card previews draw
 * their people with the same renderer, so this page's choice is the avatar that
 * shows up everywhere else.
 */

export const AVATAR_COMPONENT_ID = "avatar";

export type AvatarShape = "circle" | "rounded" | "square";

export type AvatarContent =
  /** Two letters from the person's name. */
  | "initials"
  /** A photograph, stood in for here by a neutral portrait placeholder. */
  | "photo"
  /** A silhouette, for the no-name-no-photo case. */
  | "glyph";

export type AvatarFill =
  /** A tint derived from the person, so four avatars are four colours. */
  | "tint"
  /** One saturated brand colour for everyone. */
  | "solid"
  /** Palette grey — the most self-effacing option. */
  | "neutral";

export type AvatarRing =
  | "none"
  /** Surface-coloured halo, so avatars can overlap or sit on busy artwork. */
  | "surface"
  /** Accent halo, used to mark the current user or an active speaker. */
  | "accent";

export type AvatarLayout =
  /** One avatar on its own. */
  | "single"
  /** The team side by side, spaced. */
  | "row"
  /** The team overlapping with an overflow count. */
  | "stack"
  /** Avatar plus name and role — the identity block. */
  | "identity"
  /** The size ramp, from a table cell to a profile header. */
  | "scale";

export interface AvatarSpec {
  shape: AvatarShape;
  content: AvatarContent;
  fill: AvatarFill;
  layout: AvatarLayout;
  ring?: AvatarRing;
  /** Presence marker in the trailing corner. */
  presence?: boolean;
  /** Diameter in px at preview scale; the scale layout ignores it. */
  size?: number;
  radius?: RadiusToken;
}

export const AVATAR_VARIANTS: DataDisplayVariant<AvatarSpec>[] = [
  {
    id: "circle-initials",
    name: "Circular Initials",
    description:
      "Two letters on a tint derived from the name, so every person is a different colour and a row of four is scannable. Needs no image pipeline.",
    tags: ["default", "no images"],
    spec: { shape: "circle", content: "initials", fill: "tint", layout: "row" },
  },
  {
    id: "circle-photo",
    name: "Circular Photo",
    description:
      "The classic round portrait, with initials as the fallback. Warmest option, and the only one that needs uploads, cropping and a default image.",
    tags: ["photographic", "personal"],
    spec: { shape: "circle", content: "photo", fill: "neutral", layout: "row" },
  },
  {
    id: "rounded-square",
    name: "Rounded Square",
    description:
      "Squared with a soft radius. Reads as an entity rather than a person, which makes it the better fit when clients and companies share the column.",
    tags: ["entities", "modern"],
    spec: {
      shape: "rounded",
      content: "initials",
      fill: "tint",
      layout: "row",
      radius: "rounded",
    },
  },
  {
    id: "solid-monogram",
    name: "Solid Monogram",
    description:
      "One brand colour for everybody, letters reversed out. Tidiest as a set, but it hands you no way to tell two people apart at a glance.",
    tags: ["branded", "uniform"],
    spec: { shape: "circle", content: "initials", fill: "solid", layout: "row" },
  },
  {
    id: "ring-bordered",
    name: "Ring Bordered",
    description:
      "A surface-coloured halo around each avatar. Buys separation on photographs, coloured headers and anywhere avatars must overlap.",
    tags: ["separation", "busy backgrounds"],
    spec: {
      shape: "circle",
      content: "photo",
      fill: "neutral",
      layout: "row",
      ring: "surface",
    },
  },
  {
    id: "presence-status",
    name: "With Presence",
    description:
      "A status dot notched into the corner. Only worth the complexity if presence is real and live — a stale green dot costs more trust than it earns.",
    tags: ["presence", "collaboration"],
    spec: {
      shape: "circle",
      content: "initials",
      fill: "tint",
      layout: "row",
      presence: true,
      ring: "surface",
    },
  },
  {
    id: "stacked-group",
    name: "Stacked Group",
    description:
      "Overlapping avatars closed by an overflow count. Says “these people” in the width of two of them; the trade is that names are unreadable.",
    tags: ["compact", "groups"],
    spec: {
      shape: "circle",
      content: "initials",
      fill: "tint",
      layout: "stack",
      ring: "surface",
    },
  },
  {
    id: "identity-row",
    name: "Name and Role",
    description:
      "Avatar, name and role as one block. The pattern for owner cells, comment headers and account menus — everywhere identity needs to be readable.",
    tags: ["identity", "readable"],
    spec: {
      shape: "circle",
      content: "initials",
      fill: "tint",
      layout: "identity",
      size: 26,
    },
  },
  {
    id: "size-scale",
    name: "Size Scale",
    description:
      "The same avatar at the four sizes a product needs: table cell, list row, card header, profile. Judge whether initials survive the smallest.",
    tags: ["scale", "system"],
    spec: { shape: "circle", content: "initials", fill: "tint", layout: "scale" },
  },
  {
    id: "glyph-fallback",
    name: "Glyph Fallback",
    description:
      "A neutral silhouette for the rows with no name and no photo. Every avatar system needs this state, and it is usually designed last.",
    tags: ["fallback", "empty data"],
    spec: {
      shape: "circle",
      content: "glyph",
      fill: "neutral",
      layout: "row",
    },
  },
];
