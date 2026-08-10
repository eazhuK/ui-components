import {
  COLOR_ROLE_IDS,
  type ColorPalette,
  type ColorRoleId,
  type PaletteSurface,
} from "@/features/variants/data/colorPalettes";
import { mixHex, readableTextOn, relativeLuminance, shade } from "@/lib/color";

/**
 * Turns a palette's eight base colours into the four values a UI actually
 * needs per role. Derived once here so the swatch card and the live dashboard
 * cannot drift apart, and so the data file stays one hex per role.
 */
export interface RoleTokens {
  /** The stored colour, unchanged. */
  base: string;
  /** Soft fill for badges, banners and chart backgrounds. */
  soft: string;
  /** Text/icon colour that stays legible on `soft`. */
  onSoft: string;
  /** Text/icon colour that stays legible on `base`. */
  on: string;
}

export interface PaletteTokens {
  roles: Record<ColorRoleId, RoleTokens>;
  surface: PaletteSurface;
  isDark: boolean;
}

export function paletteTokens(palette: ColorPalette): PaletteTokens {
  // Soft fills mix toward the surface, not toward white: on a dark palette a
  // white-mixed badge would glow, on a light one the two are identical.
  const isDark = relativeLuminance(palette.surface.surface) < 0.5;

  const roles = COLOR_ROLE_IDS.reduce(
    (accumulator, role) => {
      const base = palette.roles[role];
      const soft = mixHex(base, palette.surface.surface, isDark ? 0.82 : 0.88);

      accumulator[role] = {
        base,
        soft,
        // Dark chrome keeps the luminous base as its own label; light chrome
        // needs the base darkened before it clears text contrast on the tint.
        onSoft: isDark ? base : shade(base, 0.28),
        on: readableTextOn(base),
      };

      return accumulator;
    },
    {} as Record<ColorRoleId, RoleTokens>,
  );

  return { roles, surface: palette.surface, isDark };
}
