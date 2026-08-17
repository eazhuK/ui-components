/**
 * Small hex-colour helpers used by the palette previews.
 *
 * Palettes are stored as one base hex per role — tints, shades and readable
 * foregrounds are derived here rather than hand-authored, so a palette entry
 * stays short enough to read and can never contradict itself.
 */

interface Rgb {
  r: number;
  g: number;
  b: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Accepts `#rgb` and `#rrggbb`; anything else falls back to mid grey. */
export function hexToRgb(hex: string): Rgb {
  const normalized = hex.replace("#", "").trim();

  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  if (full.length !== 6 || Number.isNaN(Number.parseInt(full, 16))) {
    return { r: 128, g: 128, b: 128 };
  }

  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  };
}

function toHex({ r, g, b }: Rgb): string {
  const channel = (value: number) =>
    Math.round(clamp(value, 0, 255))
      .toString(16)
      .padStart(2, "0");

  return `#${channel(r)}${channel(g)}${channel(b)}`;
}

/** `weight` is how much of `to` ends up in the result, 0–1. */
export function mixHex(from: string, to: string, weight: number): string {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  const w = clamp(weight, 0, 1);

  return toHex({
    r: a.r + (b.r - a.r) * w,
    g: a.g + (b.g - a.g) * w,
    b: a.b + (b.b - a.b) * w,
  });
}

/** Lighter wash of a role colour — used for soft badges, chart fills and rails. */
export function tint(hex: string, amount: number): string {
  return mixHex(hex, "#ffffff", amount);
}

/** Darker variant — used for hover states and text on a soft tint. */
export function shade(hex: string, amount: number): string {
  return mixHex(hex, "#000000", amount);
}

export function withAlpha(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);

  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

/** WCAG relative luminance. */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);

  const channel = (value: number) => {
    const srgb = value / 255;

    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: string, b: string): number {
  const lighter = Math.max(relativeLuminance(a), relativeLuminance(b));
  const darker = Math.min(relativeLuminance(a), relativeLuminance(b));

  return (lighter + 0.05) / (darker + 0.05);
}

const LIGHT_INK = "#ffffff";
const DARK_INK = "#0b1220";

/**
 * Whichever of near-white / near-black reads better on `background`. Keeps
 * previews legible for every palette without storing a foreground per role —
 * which matters most for amber warning colours, where white would fail.
 */
export function readableTextOn(background: string): string {
  return contrastRatio(background, DARK_INK) >=
    contrastRatio(background, LIGHT_INK)
    ? DARK_INK
    : LIGHT_INK;
}
