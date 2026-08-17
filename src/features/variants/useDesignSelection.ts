import { useConfig } from "@/features/configurator/ConfigContext";
import type { ComponentSelection } from "@/features/configurator/configTypes";
import {
  COLOR_COMPONENT_ID,
  getPalette,
  type ColorPalette,
} from "@/features/variants/data/colorPalettes";
import {
  TYPOGRAPHY_COMPONENT_ID,
  getPairing,
  type TypographyPairing,
} from "@/features/variants/data/typographyPairings";

/**
 * The palette and typography pairing the live preview should render with.
 *
 * There is no second copy of the choice: it is read straight out of the same
 * `componentSelections` the variant cards write to, so the preview updates on
 * the click that records the decision — and survives a refresh for free,
 * because that state is what gets persisted.
 */
export interface DesignSelection {
  palette: ColorPalette;
  pairing: TypographyPairing;
  /** False while the preview is showing a fallback rather than a real choice. */
  hasPalette: boolean;
  hasPairing: boolean;
}

/**
 * Preferred wins; otherwise the first variant marked acceptable stands in, so
 * marking a palette acceptable previews it immediately instead of waiting for
 * the user to also promote it.
 *
 * Exported because the printable report has to name exactly the palette and
 * pairing the previews have been showing — one rule, not two.
 */
export function chosenVariantId(selection: ComponentSelection): string | null {
  return selection.preferredVariant ?? selection.selectedVariants[0] ?? null;
}

export function useDesignSelection(): DesignSelection {
  const { getComponentSelection } = useConfig();

  const paletteId = chosenVariantId(getComponentSelection(COLOR_COMPONENT_ID));
  const pairingId = chosenVariantId(
    getComponentSelection(TYPOGRAPHY_COMPONENT_ID),
  );

  return {
    palette: getPalette(paletteId),
    pairing: getPairing(pairingId),
    hasPalette: paletteId !== null,
    hasPairing: pairingId !== null,
  };
}
