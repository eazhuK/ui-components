import { paletteTokens } from "@/components/preview/paletteTokens";
import {
  createComponentSelection,
  type ConfigState,
} from "@/features/configurator/configTypes";
import {
  CONTENT_WIDTH_LABELS,
  DENSITY_LABELS,
  MOTION_INTENSITY_LABELS,
  MOTION_SPEED_LABELS,
  RADIUS_SPECS,
  SHADOW_LABELS,
  SPACING_SPECS,
  type RadiusSpec,
  type SpacingSpec,
} from "@/features/report/designTokens";
import type { ReviewSummary } from "@/features/review/reviewSummary";
import {
  COLOR_COMPONENT_ID,
  COLOR_ROLE_IDS,
  COLOR_ROLE_LABELS,
  COLOR_ROLE_USAGE,
  getPalette,
  type ColorPalette,
  type ColorRoleId,
} from "@/features/variants/data/colorPalettes";
import {
  TYPE_ROLE_IDS,
  TYPE_ROLE_LABELS,
  TYPOGRAPHY_COMPONENT_ID,
  getPairing,
  type TypeRoleId,
  type TypographyPairing,
} from "@/features/variants/data/typographyPairings";
import { chosenVariantId } from "@/features/variants/useDesignSelection";
import { WIZARD_STEPS } from "@/features/configurator/steps";

/**
 * The Client UI Design Specification, assembled once from the stored
 * configuration. Everything the printed document shows is resolved here so the
 * report components stay pure presentation — which is also what keeps the print
 * layout predictable, since nothing is computed mid-render.
 */

export interface ReportColorEntry {
  role: ColorRoleId;
  label: string;
  usage: string;
  hex: string;
  soft: string;
  onSoft: string;
  on: string;
}

export interface ReportSurfaceEntry {
  label: string;
  usage: string;
  hex: string;
}

export interface ReportTypeEntry {
  role: TypeRoleId;
  label: string;
  family: string;
  /** Both units, because the client reads px and the developer implements rem. */
  size: string;
  weight: number;
  lineHeight: string;
  letterSpacing: string;
  transform: string;
}

export interface ReportComment {
  label: string;
  source: string;
  text: string;
}

export interface ReportSpec {
  clientName: string;
  projectName: string;
  industry: string;
  contactName: string;
  contactEmail: string;
  /** The client's own framing of the project, captured on the review page. */
  brief: string;
  generatedAt: Date;
  configurationId: string;
  direction: {
    /** Short adjectives distilled from the actual selections. */
    qualities: string[];
    statement: string;
    paletteName: string;
    pairingName: string;
    schemeLabel: string;
  };
  colors: {
    palette: ColorPalette;
    /** False when nothing was selected and the default is being shown. */
    isSelected: boolean;
    entries: ReportColorEntry[];
    surfaces: ReportSurfaceEntry[];
  };
  typography: {
    pairing: TypographyPairing;
    isSelected: boolean;
    entries: ReportTypeEntry[];
  };
  spacing: {
    spec: SpacingSpec;
    densityLabel: string;
    contentWidth: string;
    borderWidth: string;
    shadow: string;
  };
  radius: {
    spec: RadiusSpec;
  };
  motion: {
    intensity: string;
    speed: string;
    reducedMotion: string;
  };
  review: ReviewSummary;
  comments: ReportComment[];
}

const SURFACE_USAGE: Array<{
  key: keyof ColorPalette["surface"];
  label: string;
  usage: string;
}> = [
  { key: "canvas", label: "Canvas", usage: "Page background behind panels" },
  { key: "surface", label: "Surface", usage: "Cards, panels, sheets" },
  { key: "border", label: "Border", usage: "Dividers and control outlines" },
  { key: "heading", label: "Heading text", usage: "Titles and emphasis" },
  { key: "body", label: "Body text", usage: "Paragraphs and labels" },
  { key: "muted", label: "Muted text", usage: "Hints, metadata, placeholders" },
];

const SCHEME_LABELS: Record<ColorPalette["scheme"], string> = {
  light: "Light interface",
  dark: "Dark interface",
};

function colorEntries(palette: ColorPalette): ReportColorEntry[] {
  const tokens = paletteTokens(palette);

  return COLOR_ROLE_IDS.map((role) => ({
    role,
    label: COLOR_ROLE_LABELS[role],
    usage: COLOR_ROLE_USAGE[role],
    hex: palette.roles[role].toUpperCase(),
    soft: tokens.roles[role].soft,
    onSoft: tokens.roles[role].onSoft,
    on: tokens.roles[role].on,
  }));
}

function typeEntries(pairing: TypographyPairing): ReportTypeEntry[] {
  return TYPE_ROLE_IDS.map((role) => {
    const spec = pairing.roles[role];

    return {
      role,
      label: TYPE_ROLE_LABELS[role],
      family: spec.font === "heading" ? pairing.headingFamily : pairing.bodyFamily,
      size: `${spec.size}rem · ${Math.round(spec.size * 16)}px`,
      weight: spec.weight,
      lineHeight: spec.lineHeight.toFixed(2),
      letterSpacing: spec.letterSpacing,
      transform: spec.transform === "uppercase" ? "Uppercase" : "As typed",
    };
  });
}

/**
 * The design direction, distilled from what was actually chosen rather than
 * asked for as a separate answer: the palette and pairing carry descriptive
 * tags, and the layout preferences add the structural half of the character.
 */
function buildDirection(
  palette: ColorPalette,
  pairing: TypographyPairing,
  config: ConfigState,
): ReportSpec["direction"] {
  const { layout, motion } = config.globalPreferences;
  const qualities = [
    ...palette.tags,
    ...pairing.tags,
    DENSITY_LABELS[layout.density].toLowerCase(),
    `${RADIUS_SPECS[layout.cornerRadius].label.toLowerCase()} corners`,
  ];

  // Tags repeat across catalogues, so de-duplicate before trimming to a headline.
  const unique = Array.from(new Set(qualities.map((tag) => tag.toLowerCase())));

  return {
    qualities: unique.slice(0, 6),
    statement: [
      `A ${SCHEME_LABELS[palette.scheme].toLowerCase()} built on the ${palette.name} palette`,
      `set in ${pairing.headingFamily} for headings and ${pairing.bodyFamily} for body copy.`,
      `Layout is ${DENSITY_LABELS[layout.density].toLowerCase()} with ${RADIUS_SPECS[layout.cornerRadius].label.toLowerCase()} corners,`,
      `${SHADOW_LABELS[layout.shadowDepth].split(" · ")[0].toLowerCase()} elevation`,
      `and ${MOTION_INTENSITY_LABELS[motion.intensity].split(" · ")[0].toLowerCase()} motion.`,
    ].join(" "),
    paletteName: palette.name,
    pairingName: pairing.name,
    schemeLabel: SCHEME_LABELS[palette.scheme],
  };
}

/**
 * Every note the client left, in one list: the project brief, the per-component
 * comments, and the step-level notes from the wizard. Empty notes are dropped so
 * the printed section only exists when there is something to read.
 */
function buildComments(
  config: ConfigState,
  review: ReviewSummary,
): ReportComment[] {
  const comments: ReportComment[] = [];

  if (config.client.notes.trim()) {
    comments.push({
      label: "Project brief",
      source: "Client",
      text: config.client.notes.trim(),
    });
  }

  for (const row of review.rowsWithComments) {
    comments.push({
      label: row.title,
      source: row.groupLabel,
      text: row.comments.trim(),
    });
  }

  for (const step of WIZARD_STEPS) {
    const note = config.comments[step.id]?.trim();

    if (note) {
      comments.push({ label: step.title, source: "Wizard note", text: note });
    }
  }

  return comments;
}

export function buildReportSpec(
  config: ConfigState,
  review: ReviewSummary,
  generatedAt: Date,
): ReportSpec {
  const { layout, motion } = config.globalPreferences;

  // Same resolution rule as the live previews, so the report names the palette
  // and pairing the client has been looking at all along.
  const paletteId = chosenVariantId(
    config.componentSelections[COLOR_COMPONENT_ID] ??
      createComponentSelection(COLOR_COMPONENT_ID),
  );
  const pairingId = chosenVariantId(
    config.componentSelections[TYPOGRAPHY_COMPONENT_ID] ??
      createComponentSelection(TYPOGRAPHY_COMPONENT_ID),
  );
  const palette = getPalette(paletteId);
  const pairing = getPairing(pairingId);

  return {
    clientName: config.client.clientName.trim(),
    projectName: config.client.projectName.trim(),
    industry: config.client.industry.trim(),
    contactName: config.client.contactName.trim(),
    contactEmail: config.client.contactEmail.trim(),
    brief: config.client.notes.trim(),
    generatedAt,
    configurationId: config.id,
    direction: buildDirection(palette, pairing, config),
    colors: {
      palette,
      isSelected: paletteId !== null,
      entries: colorEntries(palette),
      surfaces: SURFACE_USAGE.map((entry) => ({
        label: entry.label,
        usage: entry.usage,
        hex: palette.surface[entry.key].toUpperCase(),
      })),
    },
    typography: {
      pairing,
      isSelected: pairingId !== null,
      entries: typeEntries(pairing),
    },
    spacing: {
      spec: SPACING_SPECS[layout.density],
      densityLabel: DENSITY_LABELS[layout.density],
      contentWidth: CONTENT_WIDTH_LABELS[layout.contentWidth],
      borderWidth: `${layout.borderWidth}px`,
      shadow: SHADOW_LABELS[layout.shadowDepth],
    },
    radius: { spec: RADIUS_SPECS[layout.cornerRadius] },
    motion: {
      intensity: MOTION_INTENSITY_LABELS[motion.intensity],
      speed: MOTION_SPEED_LABELS[motion.speed],
      reducedMotion: motion.respectsReducedMotion
        ? "Honours prefers-reduced-motion"
        : "Motion always plays",
    },
    review,
    comments: buildComments(config, review),
  };
}
