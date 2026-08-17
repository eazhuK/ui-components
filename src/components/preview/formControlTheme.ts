import type { CSSProperties } from "react";
import {
  paletteTokens,
  type PaletteTokens,
} from "@/components/preview/paletteTokens";
import { useConfig } from "@/features/configurator/ConfigContext";
import type {
  DensityToken,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/formControls/types";
import {
  typeStyleFor,
  type TypeRoleId,
  type TypographyPairing,
} from "@/features/variants/data/typographyPairings";
import { useDesignSelection } from "@/features/variants/useDesignSelection";
import { mixHex, withAlpha } from "@/lib/color";

/**
 * The theme every form-control specimen draws with.
 *
 * It is assembled from decisions the user has already made rather than from the
 * app's own styling: colours come from the selected palette, text from the
 * selected pairing, and corner radius, padding, border weight and shadow depth
 * from the project's global layout preferences. A variant only overrides those
 * globals where the override *is* the variant — a pill-shaped search bar has to
 * be pill-shaped to be worth showing.
 */

/** Padding and height a control is drawn at, in px at preview scale. */
export interface DensityMetrics {
  /** Vertical padding inside the control. */
  y: number;
  /** Horizontal padding inside the control. */
  x: number;
  /** Gap between a control and its label or helper text. */
  gap: number;
}

export interface FormControlTheme {
  tokens: PaletteTokens;
  pairing: TypographyPairing;
  /** Border thickness from the project's `layout.borderWidth`, clamped to 1–3. */
  borderWidth: number;
  /**
   * Corner radius in px. `undefined` and `"global"` both resolve to the
   * project's choice; `max` caps the result so a pill token cannot round a tall
   * textarea into an oval.
   */
  radius: (token?: RadiusToken, max?: number) => number;
  density: (token?: DensityToken) => DensityMetrics;
  /**
   * A box-shadow for the requested depth, or `undefined` when the project has
   * asked for no shadows — so "no shadows" is honoured even on variants whose
   * whole idea is elevation.
   */
  shadow: (token: ShadowToken, color?: string) => string | undefined;
  /** Type styles from the selected pairing, already scaled for a preview card. */
  type: (role: TypeRoleId, scale?: number) => CSSProperties;
}

/** Previews are drawn a little under real size so a card holds a whole control. */
const PREVIEW_SCALE = 0.82;

const RADIUS_PX: Record<Exclude<RadiusToken, "global">, number> = {
  square: 0,
  subtle: 4,
  rounded: 10,
  pill: 999,
};

const DENSITY_METRICS: Record<Exclude<DensityToken, "global">, DensityMetrics> =
  {
    compact: { y: 5, x: 9, gap: 4 },
    comfortable: { y: 7, x: 11, gap: 6 },
    spacious: { y: 10, x: 14, gap: 8 },
  };

export function useFormControlTheme(): FormControlTheme {
  const { config } = useConfig();
  const { palette, pairing } = useDesignSelection();

  const layout = config.globalPreferences.layout;
  const tokens = paletteTokens(palette);
  const shadowsOff = layout.shadowDepth === "none";

  return {
    tokens,
    pairing,
    borderWidth: Math.min(3, Math.max(1, Math.round(layout.borderWidth))),

    radius: (token = "global", max = Number.POSITIVE_INFINITY) => {
      const resolved = token === "global" ? layout.cornerRadius : token;

      return Math.min(RADIUS_PX[resolved], max);
    },

    density: (token = "global") =>
      DENSITY_METRICS[token === "global" ? layout.density : token],

    shadow: (token, color = tokens.roles.primary.base) => {
      if (shadowsOff || token === "none") return undefined;

      switch (token) {
        case "soft":
          return `0 1px 2px ${withAlpha(tokens.surface.heading, 0.08)}`;
        case "raised":
          return `0 4px 10px -2px ${withAlpha(tokens.surface.heading, 0.22)}`;
        case "glow":
          return `0 6px 16px -4px ${withAlpha(color, 0.55)}`;
        // Hard offset, no blur — the flat-shadow look, and the one case where a
        // "flat" project setting should still show something.
        case "offset":
          return `3px 3px 0 0 ${color}`;
      }
    },

    type: (role, scale = 1) => typeStyleFor(pairing, role, PREVIEW_SCALE * scale),
  };
}

/**
 * A faintly shaded fill that reads as "input background" on both light and dark
 * palettes: it leans on the palette's own border colour rather than on grey, so
 * a filled input never looks pasted on from another theme.
 */
export function fieldFill(tokens: PaletteTokens, strength = 0.45): string {
  return mixHex(tokens.surface.border, tokens.surface.surface, strength);
}
