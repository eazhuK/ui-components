import { PaletteSpecimen } from "@/components/preview/PaletteSpecimen";
import { TypeSpecimen } from "@/components/preview/TypeSpecimen";
import {
  COLOR_COMPONENT_ID,
  COLOR_PALETTES,
} from "@/features/variants/data/colorPalettes";
import {
  TYPOGRAPHY_COMPONENT_ID,
  TYPOGRAPHY_PAIRINGS,
} from "@/features/variants/data/typographyPairings";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * The two foundation sections, assembled from the catalogues in `./data`.
 *
 * Neither config lists an option by hand: the variants are a projection of the
 * data files, so a new palette or pairing appears on the page — and in the
 * summary, the comments and the persisted configuration — with no change here.
 */

export const COLOR_PALETTE_CONFIG: ComponentVariantConfig = {
  id: COLOR_COMPONENT_ID,
  title: "Color Palette",
  description:
    "The full semantic set — primary, secondary, accent, neutral and the four status colors — shown in use rather than as loose swatches.",
  group: "Foundations",
  guidance:
    "Judge each palette on the miniature interface, not the swatch strip: the status colors matter as much as the brand ones. Marking a palette applies it to the live preview immediately.",
  commentPlaceholder:
    "e.g. the primary is right but the error red is too aggressive for form validation.",
  showsLivePreview: true,
  variants: COLOR_PALETTES.map((palette) => ({
    id: palette.id,
    title: palette.name,
    description: palette.description,
    tags: palette.tags,
    preview: <PaletteSpecimen palette={palette} />,
  })),
};

export const TYPOGRAPHY_CONFIG: ComponentVariantConfig = {
  id: TYPOGRAPHY_COMPONENT_ID,
  title: "Typography",
  description:
    "Heading and body pairings, each demonstrated across all six roles: heading, subheading, paragraph, label, button and small text.",
  group: "Foundations",
  guidance:
    "Read the paragraph before judging the headline — most of an interface is body text. The live preview below shows your pairing on real UI, in your chosen palette.",
  commentPlaceholder:
    "e.g. love the headings, but the body size is too small for our audience.",
  showsLivePreview: true,
  variants: TYPOGRAPHY_PAIRINGS.map((pairing) => ({
    id: pairing.id,
    title: pairing.name,
    description: pairing.description,
    // Lead with the stacks themselves — it is the first thing anyone asks.
    tags: [`${pairing.headingFamily} / ${pairing.bodyFamily}`, ...pairing.tags],
    preview: <TypeSpecimen pairing={pairing} scale={0.9} />,
  })),
};
