/**
 * The colour palette catalogue.
 *
 * Pure data: no JSX, no React, no Tailwind classes. The variant grid, the card
 * previews and the live dashboard all render from these entries, so adding a
 * palette is a change to this file alone.
 *
 * Every palette carries the same eight semantic roles plus the surface set the
 * roles have to sit on. Only one hex is stored per role — tints, shades and
 * readable foregrounds are derived at render time by `@/lib/color`.
 */

/**
 * Component id this catalogue is stored under in `componentSelections`. Lives
 * here rather than in the variant config so the live preview can resolve the
 * chosen palette without importing the page's JSX.
 */
export const COLOR_COMPONENT_ID = "color-palette";

/** The eight roles every palette has to answer for. Order is display order. */
export const COLOR_ROLE_IDS = [
  "primary",
  "secondary",
  "accent",
  "neutral",
  "success",
  "warning",
  "error",
  "information",
] as const;

export type ColorRoleId = (typeof COLOR_ROLE_IDS)[number];

export const COLOR_ROLE_LABELS: Record<ColorRoleId, string> = {
  primary: "Primary",
  secondary: "Secondary",
  accent: "Accent",
  neutral: "Neutral",
  success: "Success",
  warning: "Warning",
  error: "Error",
  information: "Information",
};

/** What each role is for, shown in the palette legend. */
export const COLOR_ROLE_USAGE: Record<ColorRoleId, string> = {
  primary: "Main actions, active navigation, brand emphasis",
  secondary: "Supporting actions, headers, dark surfaces",
  accent: "Highlights, charts, selected states",
  neutral: "Body text, borders, muted UI furniture",
  success: "Confirmations, positive metrics, healthy status",
  warning: "Non-blocking risks, pending or degraded status",
  error: "Failures, destructive actions, validation",
  information: "Tips, neutral notices, informational badges",
};

/** Chrome the roles are placed on. Dark palettes simply invert these values. */
export interface PaletteSurface {
  /** Page background behind cards. */
  canvas: string;
  /** Card and panel background. */
  surface: string;
  border: string;
  heading: string;
  body: string;
  muted: string;
}

export interface ColorPalette {
  /** Stored in the configuration as a variant id — never rename. */
  id: string;
  name: string;
  description: string;
  /** Short qualities shown under the preview. */
  tags: string[];
  /** `dark` palettes are previewed on their own dark chrome. */
  scheme: "light" | "dark";
  roles: Record<ColorRoleId, string>;
  surface: PaletteSurface;
}

/** Shared light chrome, so palettes only override what actually differs. */
const LIGHT_SURFACE: PaletteSurface = {
  canvas: "#f8fafc",
  surface: "#ffffff",
  border: "#e2e8f0",
  heading: "#0f172a",
  body: "#334155",
  muted: "#64748b",
};

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: "corporate-indigo",
    name: "Corporate Indigo",
    description:
      "The dependable SaaS default: indigo primary, cool slate chrome and unambiguous status colors.",
    tags: ["safe default", "b2b", "high trust"],
    scheme: "light",
    roles: {
      primary: "#4f46e5",
      secondary: "#0f172a",
      accent: "#06b6d4",
      neutral: "#64748b",
      success: "#16a34a",
      warning: "#d97706",
      error: "#dc2626",
      information: "#2563eb",
    },
    surface: LIGHT_SURFACE,
  },
  {
    id: "nordic-frost",
    name: "Nordic Frost",
    description:
      "Airy sky-blue primary on a cooled canvas. Calm and spacious, works well with lots of white space.",
    tags: ["calm", "airy", "product"],
    scheme: "light",
    roles: {
      primary: "#0284c7",
      secondary: "#1e293b",
      accent: "#6366f1",
      neutral: "#94a3b8",
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      information: "#0ea5e9",
    },
    surface: { ...LIGHT_SURFACE, canvas: "#f1f5f9", muted: "#7c8ba1" },
  },
  {
    id: "fintech-navy",
    name: "Fintech Navy",
    description:
      "Deep navy secondary with a confident blue primary and a teal accent. Reads as secure and institutional.",
    tags: ["finance", "institutional", "dense data"],
    scheme: "light",
    roles: {
      primary: "#1d4ed8",
      secondary: "#0b2545",
      accent: "#14b8a6",
      neutral: "#64748b",
      success: "#059669",
      warning: "#d97706",
      error: "#dc2626",
      information: "#0ea5e9",
    },
    surface: {
      canvas: "#f6f8fc",
      surface: "#ffffff",
      border: "#dee5f0",
      heading: "#0b2545",
      body: "#33415a",
      muted: "#6b7a93",
    },
  },
  {
    id: "evergreen-growth",
    name: "Evergreen Growth",
    description:
      "Forest green primary with a gold accent. Suits reporting, sustainability and anything money-adjacent.",
    tags: ["organic", "reporting", "premium"],
    scheme: "light",
    roles: {
      primary: "#047857",
      secondary: "#064e3b",
      accent: "#ca8a04",
      neutral: "#6b7280",
      success: "#059669",
      warning: "#b45309",
      error: "#b91c1c",
      information: "#0369a1",
    },
    surface: {
      canvas: "#f7faf8",
      surface: "#ffffff",
      border: "#dde7e2",
      heading: "#052e24",
      body: "#2f3e39",
      muted: "#6b7b75",
    },
  },
  {
    id: "clinical-teal",
    name: "Clinical Teal",
    description:
      "Teal primary with restrained status colors. Clean and low-anxiety — a common choice for health and ops tools.",
    tags: ["healthcare", "operations", "low anxiety"],
    scheme: "light",
    roles: {
      primary: "#0d9488",
      secondary: "#0f3d3a",
      accent: "#6366f1",
      neutral: "#64748b",
      success: "#15803d",
      warning: "#c2410c",
      error: "#be123c",
      information: "#0891b2",
    },
    surface: {
      canvas: "#f5fafa",
      surface: "#ffffff",
      border: "#dceae8",
      heading: "#0f3d3a",
      body: "#334f4d",
      muted: "#6b8280",
    },
  },
  {
    id: "royal-violet",
    name: "Royal Violet",
    description:
      "Violet primary with a pink accent. Expressive and modern — best where the brand is meant to be noticed.",
    tags: ["creative", "expressive", "consumer"],
    scheme: "light",
    roles: {
      primary: "#7c3aed",
      secondary: "#312e81",
      accent: "#ec4899",
      neutral: "#6b7280",
      success: "#22c55e",
      warning: "#f59e0b",
      error: "#e11d48",
      information: "#3b82f6",
    },
    surface: {
      canvas: "#faf8ff",
      surface: "#ffffff",
      border: "#e9e3f7",
      heading: "#1e1b4b",
      body: "#3f3b5c",
      muted: "#6f6a8c",
    },
  },
  {
    id: "sunset-coral",
    name: "Sunset Coral",
    description:
      "Warm orange primary on a cream canvas with a coral accent. Approachable and consumer-facing.",
    tags: ["warm", "consumer", "friendly"],
    scheme: "light",
    roles: {
      primary: "#ea580c",
      secondary: "#7c2d12",
      accent: "#f43f5e",
      neutral: "#78716c",
      success: "#16a34a",
      warning: "#d97706",
      error: "#dc2626",
      information: "#0ea5e9",
    },
    surface: {
      canvas: "#fff9f5",
      surface: "#ffffff",
      border: "#f3e4da",
      heading: "#431407",
      body: "#57534e",
      muted: "#8a817c",
    },
  },
  {
    id: "botanical-sage",
    name: "Botanical Sage",
    description:
      "Muted olive primary with a terracotta accent. Soft, editorial and deliberately un-corporate.",
    tags: ["soft", "editorial", "wellness"],
    scheme: "light",
    roles: {
      primary: "#4d7c0f",
      secondary: "#365314",
      accent: "#c2410c",
      neutral: "#78716c",
      success: "#15803d",
      warning: "#b45309",
      error: "#b91c1c",
      information: "#0e7490",
    },
    surface: {
      canvas: "#f8faf5",
      surface: "#ffffff",
      border: "#e4eadb",
      heading: "#1a2e05",
      body: "#3f4a32",
      muted: "#6e7a5e",
    },
  },
  {
    id: "editorial-ink",
    name: "Editorial Ink",
    description:
      "Near-monochrome: black primary, ochre accent, color reserved almost entirely for status.",
    tags: ["minimal", "monochrome", "content-led"],
    scheme: "light",
    roles: {
      primary: "#111827",
      secondary: "#374151",
      accent: "#b45309",
      neutral: "#9ca3af",
      success: "#15803d",
      warning: "#a16207",
      error: "#991b1b",
      information: "#1d4ed8",
    },
    surface: {
      canvas: "#fafaf9",
      surface: "#ffffff",
      border: "#e7e5e4",
      heading: "#111827",
      body: "#3f3f46",
      muted: "#71717a",
    },
  },
  {
    id: "midnight-contrast",
    name: "Midnight Contrast",
    description:
      "Dark-first chrome with luminous roles. Suits dashboards that run all day on large screens.",
    tags: ["dark mode", "dashboards", "high contrast"],
    scheme: "dark",
    roles: {
      primary: "#60a5fa",
      secondary: "#a78bfa",
      accent: "#22d3ee",
      neutral: "#64748b",
      success: "#34d399",
      warning: "#fbbf24",
      error: "#f87171",
      information: "#38bdf8",
    },
    surface: {
      canvas: "#0b1220",
      surface: "#111c2e",
      border: "#1e2b44",
      heading: "#f8fafc",
      body: "#cbd5e1",
      muted: "#94a3b8",
    },
  },
];

/** The palette the live preview falls back to before anything is chosen. */
export const DEFAULT_PALETTE_ID = COLOR_PALETTES[0].id;

export function getPalette(paletteId: string | null | undefined): ColorPalette {
  return (
    COLOR_PALETTES.find((palette) => palette.id === paletteId) ??
    COLOR_PALETTES[0]
  );
}
