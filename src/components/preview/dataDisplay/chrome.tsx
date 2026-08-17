import type { CSSProperties, ReactNode } from "react";
import {
  fieldFill,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { navSurface } from "@/components/preview/navigation/chrome";
import {
  AlertIcon,
  CalendarIcon,
  CheckCircleIcon,
  CheckIcon,
  ChartIcon,
  CloseIcon,
  ColumnsIcon,
  DownloadIcon,
  EllipsisIcon,
  FilterIcon,
  FolderIcon,
  InboxIcon,
  InfoIcon,
  LockIcon,
  PencilIcon,
  PlusIcon,
  RefreshIcon,
  ReportIcon,
  SearchIcon,
  TrashIcon,
  UploadIcon,
  UserIcon,
  UsersIcon,
} from "@/components/ui/icons";
import type {
  AvatarSpec,
} from "@/features/variants/data/dataDisplay/avatarVariants";
import type { BadgeSpec } from "@/features/variants/data/dataDisplay/badgeVariants";
import type { SamplePerson } from "@/features/variants/data/dataDisplay/sampleContent";
import type {
  DataIconKey,
  RadiusToken,
  RowActionStyle,
  ShadowToken,
  StatusTone,
  SurfaceTone,
} from "@/features/variants/data/dataDisplay/types";
import type { ColorRoleId } from "@/features/variants/data/colorPalettes";
import type { RoleTokens } from "@/components/preview/paletteTokens";
import { mixHex, withAlpha } from "@/lib/color";

/**
 * The chrome every data-display specimen is built from.
 *
 * Status tones, panels, rules, badges, avatars and the four little charts, shared
 * by the table, the card, the list, the badge, the avatar, the empty state and
 * the metric widget — so a "Paid" badge in a table cell is demonstrably the same
 * badge the badge page offers, and a table's rules are the same hairline the list
 * divides its rows with. Each component's own file is then only about what makes
 * that component different.
 */

/**
 * Data display draws with the same theme the form controls and navigation do:
 * the selected palette, the selected type pairing, and the project's radius,
 * density, border and shadow preferences. Aliased rather than rebuilt so a
 * "rounded" card and a "rounded" input can never resolve to different values.
 */
export { useFormControlTheme as useDataTheme } from "@/components/preview/formControlTheme";
export type DataTheme = FormControlTheme;

/**
 * Container fills, resolved by the same function the navigation containers use —
 * a tinted table header and a tinted navbar are one decision, not two lookalikes.
 */
export { navSurface as dataSurface } from "@/components/preview/navigation/chrome";
export type { NavSurface as DataSurface } from "@/components/preview/navigation/chrome";

export const DATA_ICONS: Record<
  DataIconKey,
  (props: { style?: CSSProperties }) => ReactNode
> = {
  invoices: ReportIcon,
  clients: UsersIcon,
  reports: ChartIcon,
  revenue: ChartIcon,
  search: SearchIcon,
  filter: FilterIcon,
  columns: ColumnsIcon,
  export: DownloadIcon,
  inbox: InboxIcon,
  folder: FolderIcon,
  alert: AlertIcon,
  lock: LockIcon,
  plus: PlusIcon,
  upload: UploadIcon,
  refresh: RefreshIcon,
  user: UserIcon,
  calendar: CalendarIcon,
};

/** The glyph each status tone carries, for the badges that name their meaning. */
const TONE_ICONS: Record<
  StatusTone,
  (props: { style?: CSSProperties }) => ReactNode
> = {
  success: CheckCircleIcon,
  warning: RefreshIcon,
  error: AlertIcon,
  information: InfoIcon,
  neutral: PencilIcon,
  primary: CheckIcon,
};

/** A status tone is a palette role: nothing here invents a green. */
const TONE_ROLES: Record<StatusTone, ColorRoleId> = {
  success: "success",
  warning: "warning",
  error: "error",
  information: "information",
  neutral: "neutral",
  primary: "primary",
};

export function statusTokens(theme: DataTheme, tone: StatusTone): RoleTokens {
  return theme.tokens.roles[TONE_ROLES[tone]];
}

/** Text that never wraps out of a narrow preview card. */
export const CLAMP: CSSProperties = {
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

/**
 * Paints the selected palette's own page colour behind a specimen, so a dark
 * palette's table is never judged against the app's light card.
 *
 * `bleed` is the difference between a widget and a full-width surface: a metric
 * card is drawn inset with the page around it, a table is drawn edge to edge.
 */
export function DataStage({
  theme,
  children,
  minHeight = "7rem",
  bleed = false,
  align = "stretch",
}: {
  theme: DataTheme;
  children: ReactNode;
  minHeight?: string;
  bleed?: boolean;
  align?: "stretch" | "center";
}) {
  const { surface } = theme.tokens;

  return (
    <div
      className="w-full overflow-hidden rounded-lg border"
      style={{
        backgroundColor: surface.canvas,
        borderColor: surface.border,
        padding: bleed ? 0 : 10,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "stretch",
        justifyContent: "center",
        minHeight,
      }}
    >
      {children}
    </div>
  );
}

/** The box a data container is drawn in: fill, rule, corners, depth. */
export function panelStyle(
  theme: DataTheme,
  options: {
    tone?: SurfaceTone;
    radius?: RadiusToken;
    maxRadius?: number;
    shadow?: ShadowToken;
    /** `false` drops the outer rule — for panels defined by elevation alone. */
    bordered?: boolean;
  } = {},
): CSSProperties {
  const ns = navSurface(theme, options.tone ?? "surface");
  const style: CSSProperties = {
    backgroundColor: ns.background,
    borderRadius: theme.radius(options.radius, options.maxRadius ?? 12),
    overflow: "hidden",
  };

  if (options.bordered !== false) {
    style.border = `${theme.borderWidth}px solid ${ns.border}`;
  }

  if (options.shadow) {
    style.boxShadow = theme.shadow(options.shadow);
  }

  return style;
}

/** The hairline rules and dividers every data component is ruled with. */
export function rule(theme: DataTheme, color?: string): string {
  return `${theme.borderWidth}px solid ${color ?? theme.tokens.surface.border}`;
}

/** A glyph sized and coloured for use inside a data component. */
export function Glyph({
  icon,
  color,
  size = 13,
}: {
  icon: DataIconKey;
  color: string;
  size?: number;
}) {
  const Icon = DATA_ICONS[icon];

  return <Icon style={{ width: size, height: size, color, flexShrink: 0 }} />;
}

/* ------------------------------------------------------------------ badges */

/** What a table, list or card cell uses when the badge page has no say yet. */
export const DEFAULT_BADGE: BadgeSpec = {
  fill: "soft",
  shape: "pill",
  size: "small",
};

const BADGE_TEXT_SCALE: Record<NonNullable<BadgeSpec["size"]>, number> = {
  micro: 0.8,
  small: 0.9,
  regular: 1,
};

const BADGE_PADDING: Record<
  NonNullable<BadgeSpec["size"]>,
  { y: number; x: number }
> = {
  micro: { y: 1, x: 4 },
  small: { y: 2, x: 6 },
  regular: { y: 3, x: 9 },
};

/**
 * One badge, drawn from a `BadgeSpec`. Shared by the badge page and by every
 * status cell in the table, list and card previews.
 *
 * The dot treatments deliberately neutralise the box: their whole idea is that
 * the tone lives in the marker, so the label stays body-coloured and the badge
 * survives greyscale.
 */
export function BadgeChip({
  theme,
  label,
  tone,
  spec = DEFAULT_BADGE,
  onSurface,
}: {
  theme: DataTheme;
  label: string;
  tone: StatusTone;
  spec?: BadgeSpec;
  /** Background the badge sits on, so ghost fills can borrow their own tint. */
  onSurface?: string;
}) {
  const { surface } = theme.tokens;
  const role = statusTokens(theme, tone);
  const size = spec.size ?? "small";
  const pad = BADGE_PADDING[size];
  const scale = BADGE_TEXT_SCALE[size];
  const markerLed = spec.marker === "dot";

  const radius =
    spec.shape === "pill"
      ? 999
      : theme.radius(spec.radius, spec.shape === "square" ? 4 : 8);

  const box: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: size === "micro" ? 3 : 4,
    padding: `${pad.y}px ${pad.x}px`,
    borderRadius: radius,
    border: `${theme.borderWidth}px solid transparent`,
    maxWidth: "100%",
  };

  // A dot-led badge is a neutral container: the colour is in the marker, so the
  // fill and label stay palette-neutral whatever the tone.
  let color = markerLed ? surface.body : role.onSoft;

  switch (spec.fill) {
    case "soft":
      box.backgroundColor = markerLed
        ? mixHex(surface.border, onSurface ?? surface.surface, 0.4)
        : role.soft;
      break;

    case "solid":
      box.backgroundColor = markerLed ? role.soft : role.base;
      color = markerLed ? role.onSoft : role.on;
      break;

    case "outline":
      box.borderColor = markerLed ? surface.border : role.onSoft;
      break;

    case "ghost":
      box.padding = `${pad.y}px 0`;
      break;
  }

  if (spec.bar) {
    box.borderLeft = `2px solid ${role.base}`;
    box.borderTopLeftRadius = 2;
    box.borderBottomLeftRadius = 2;
  }

  const text = spec.uppercase
    ? theme.type("label", scale)
    : { ...theme.type("small", scale), fontWeight: 600 as const };

  return (
    <span style={box}>
      {markerLed ? (
        <span
          aria-hidden="true"
          style={{
            width: size === "micro" ? 4 : 5,
            height: size === "micro" ? 4 : 5,
            borderRadius: 999,
            flexShrink: 0,
            backgroundColor: role.base,
          }}
        />
      ) : null}
      {spec.marker === "icon" ? (
        <ToneGlyph tone={tone} color={color} size={size === "micro" ? 10 : 12} />
      ) : null}
      <span style={{ ...text, color, ...CLAMP }}>{label}</span>
      {spec.removable ? (
        <CloseIcon
          style={{
            width: size === "micro" ? 9 : 11,
            height: size === "micro" ? 9 : 11,
            color,
            flexShrink: 0,
            opacity: 0.8,
          }}
        />
      ) : null}
    </span>
  );
}

function ToneGlyph({
  tone,
  color,
  size,
}: {
  tone: StatusTone;
  color: string;
  size: number;
}) {
  const Icon = TONE_ICONS[tone];

  return <Icon style={{ width: size, height: size, color, flexShrink: 0 }} />;
}

/** A solid numeric counter — the notification-badge shape. */
export function CountBadge({
  theme,
  value,
  tone = "primary",
  spec = DEFAULT_BADGE,
}: {
  theme: DataTheme;
  value: string;
  tone?: StatusTone;
  spec?: BadgeSpec;
}) {
  const role = statusTokens(theme, tone);
  const solid = spec.fill === "solid";

  return (
    <span
      style={{
        ...theme.type("small", 0.9),
        fontWeight: 700,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 18,
        padding: "1px 5px",
        borderRadius: spec.shape === "pill" ? 999 : theme.radius(spec.radius, 6),
        backgroundColor: solid ? role.base : role.soft,
        color: solid ? role.on : role.onSoft,
        flexShrink: 0,
      }}
    >
      {value}
    </span>
  );
}

/* ----------------------------------------------------------------- avatars */

/** What a table, list or card row uses when the avatar page has no say yet. */
export const DEFAULT_AVATAR: AvatarSpec = {
  shape: "circle",
  content: "initials",
  fill: "tint",
  layout: "single",
};

/**
 * The roles an initials avatar tints itself from. Chosen by name so the same
 * person is always the same colour, and kept to roles the palette actually
 * defines — a derived hue would drift away from the selected theme.
 */
const AVATAR_ROLES: ColorRoleId[] = [
  "primary",
  "accent",
  "information",
  "secondary",
  "success",
];

function personRole(theme: DataTheme, seed: string): RoleTokens {
  const hash = [...seed].reduce((total, char) => total + char.charCodeAt(0), 0);

  return theme.tokens.roles[AVATAR_ROLES[hash % AVATAR_ROLES.length]];
}

/**
 * One avatar, drawn from an `AvatarSpec`. Shared by the avatar page and by the
 * table, list and card previews, so an avatar decision is visible everywhere a
 * person appears.
 */
export function AvatarBubble({
  theme,
  person,
  spec = DEFAULT_AVATAR,
  size,
  /** Fill behind the avatar, which a ring has to match to read as a halo. */
  onSurface,
}: {
  theme: DataTheme;
  person: Pick<SamplePerson, "initials" | "name" | "online">;
  spec?: AvatarSpec;
  size?: number;
  onSurface?: string;
}) {
  const { surface, roles } = theme.tokens;
  const diameter = size ?? spec.size ?? 24;
  const role = personRole(theme, person.name);
  const ground = onSurface ?? surface.surface;

  const fill =
    spec.fill === "solid"
      ? roles.primary.base
      : spec.fill === "neutral"
        ? fieldFill(theme.tokens, 0.7)
        : role.soft;

  const ink =
    spec.fill === "solid"
      ? roles.primary.on
      : spec.fill === "neutral"
        ? surface.muted
        : role.onSoft;

  const radius =
    spec.shape === "circle"
      ? 999
      : theme.radius(spec.radius, spec.shape === "square" ? 3 : Math.round(diameter / 3));

  const ringWidth = spec.ring && spec.ring !== "none" ? 2 : 0;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-flex",
        flexShrink: 0,
        width: diameter,
        height: diameter,
      }}
    >
      <span
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          height: "100%",
          borderRadius: radius,
          overflow: "hidden",
          backgroundColor: fill,
          boxShadow:
            ringWidth > 0
              ? `0 0 0 ${ringWidth}px ${
                  spec.ring === "accent" ? roles.primary.base : ground
                }`
              : undefined,
        }}
      >
        {spec.content === "photo" ? (
          <PhotoStub theme={theme} seed={person.name} radius={radius} />
        ) : spec.content === "glyph" ? (
          <UserIcon
            style={{
              width: Math.round(diameter * 0.6),
              height: Math.round(diameter * 0.6),
              color: ink,
            }}
          />
        ) : (
          <span
            style={{
              ...theme.type("small", Math.max(0.72, diameter / 34)),
              fontWeight: 700,
              color: ink,
              lineHeight: 1,
            }}
          >
            {person.initials}
          </span>
        )}
      </span>

      {spec.presence ? (
        <span
          aria-label={person.online ? "Online" : "Away"}
          style={{
            position: "absolute",
            right: -1,
            bottom: -1,
            width: Math.max(6, Math.round(diameter * 0.28)),
            height: Math.max(6, Math.round(diameter * 0.28)),
            borderRadius: 999,
            backgroundColor: person.online
              ? roles.success.base
              : fieldFill(theme.tokens, 0.9),
            boxShadow: `0 0 0 1.5px ${ground}`,
          }}
        />
      ) : null}
    </span>
  );
}

/**
 * Stands in for a photograph. There are no image assets in this app and a remote
 * URL would make a preview depend on the network, so a portrait is drawn as a
 * shoulders-and-head silhouette over a soft gradient — enough to judge the shape,
 * the ring and the crop, which is what the variant is actually about.
 */
function PhotoStub({
  theme,
  seed,
  radius,
}: {
  theme: DataTheme;
  seed: string;
  radius: number;
}) {
  const role = personRole(theme, seed);
  const { surface } = theme.tokens;

  return (
    <span
      aria-hidden="true"
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        height: "100%",
        borderRadius: radius,
        background: `linear-gradient(160deg, ${role.soft}, ${mixHex(role.base, surface.surface, 0.55)})`,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: "22%",
          width: "34%",
          height: "34%",
          transform: "translateX(-50%)",
          borderRadius: 999,
          backgroundColor: withAlpha(role.onSoft, 0.55),
        }}
      />
      <span
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-14%",
          width: "62%",
          height: "44%",
          transform: "translateX(-50%)",
          borderRadius: "999px 999px 0 0",
          backgroundColor: withAlpha(role.onSoft, 0.55),
        }}
      />
    </span>
  );
}

/* ------------------------------------------------------- row-level controls */

/** The checkbox a selectable row or list item carries. */
export function MiniCheckbox({
  theme,
  checked,
  size = 12,
}: {
  theme: DataTheme;
  checked: boolean;
  size?: number;
}) {
  const { surface, roles } = theme.tokens;

  return (
    <span
      role="img"
      aria-label={checked ? "Selected" : "Not selected"}
      style={{
        display: "grid",
        placeItems: "center",
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: theme.radius(undefined, 3),
        border: `${theme.borderWidth}px solid ${checked ? roles.primary.base : surface.border}`,
        backgroundColor: checked ? roles.primary.base : surface.surface,
      }}
    >
      {checked ? (
        <CheckIcon
          style={{ width: size - 3, height: size - 3, color: roles.primary.on }}
        />
      ) : null}
    </span>
  );
}

/**
 * The trailing controls on a row. Icons are discoverable but cost width and get
 * mis-clicked; a menu is compact and hides everything behind a second tap; a
 * link commits to exactly one action. Same three choices in a table and a list.
 */
export function RowActions({
  theme,
  kind,
  label,
  color,
  size = 12,
}: {
  theme: DataTheme;
  kind: RowActionStyle;
  /** Copy for the link form. */
  label?: string;
  color?: string;
  size?: number;
}) {
  const { surface, roles } = theme.tokens;
  const ink = color ?? surface.muted;

  if (kind === "none") return null;

  if (kind === "link") {
    return (
      <span
        style={{
          ...theme.type("small", 0.88),
          fontWeight: 600,
          color: roles.primary.base,
          flexShrink: 0,
        }}
      >
        {label}
      </span>
    );
  }

  if (kind === "menu") {
    return (
      <EllipsisIcon
        style={{ width: size + 2, height: size + 2, color: ink, flexShrink: 0 }}
      />
    );
  }

  return (
    <span style={{ display: "inline-flex", gap: 5, flexShrink: 0 }}>
      <PencilIcon style={{ width: size, height: size, color: ink }} />
      <TrashIcon style={{ width: size, height: size, color: ink }} />
    </span>
  );
}

/* --------------------------------------------------------------- toolbars */

/** A search field reduced to the width a preview can spare. */
export function SearchStub({
  theme,
  placeholder,
  compact = false,
}: {
  theme: DataTheme;
  placeholder: string;
  compact?: boolean;
}) {
  const { surface } = theme.tokens;

  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 5,
        flex: 1,
        minWidth: 0,
        padding: compact ? "2px 6px" : "3px 7px",
        borderRadius: theme.radius(undefined, 8),
        backgroundColor: fieldFill(theme.tokens, 0.5),
        border: rule(theme, "transparent"),
      }}
    >
      <SearchIcon style={{ width: 11, height: 11, color: surface.muted }} />
      <span
        style={{ ...theme.type("small", 0.88), color: surface.muted, ...CLAMP }}
      >
        {placeholder}
      </span>
    </span>
  );
}

/** A quiet outlined control in a toolbar: "Columns", "Export", "Add filter". */
export function ToolbarButton({
  theme,
  label,
  icon,
  tone = "quiet",
}: {
  theme: DataTheme;
  label: string;
  icon?: DataIconKey;
  tone?: "quiet" | "primary";
}) {
  const { surface, roles } = theme.tokens;
  const primary = tone === "primary";

  return (
    <span
      style={{
        ...theme.type("small", 0.88),
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        flexShrink: 0,
        fontWeight: 600,
        padding: "2px 7px",
        borderRadius: theme.radius(undefined, 8),
        backgroundColor: primary ? roles.primary.base : surface.surface,
        color: primary ? roles.primary.on : surface.body,
        border: rule(theme, primary ? roles.primary.base : surface.border),
      }}
    >
      {icon ? (
        <Glyph
          icon={icon}
          color={primary ? roles.primary.on : surface.muted}
          size={11}
        />
      ) : null}
      {label}
    </span>
  );
}

/* ----------------------------------------------------------------- charts */

/**
 * A sparkline. Drawn as an SVG polyline over a normalised series so it scales to
 * whatever width the card has left, with an optional area fill underneath.
 */
export function SparkLine({
  series,
  color,
  fill = true,
  height = 26,
}: {
  series: readonly number[];
  color: string;
  fill?: boolean;
  height?: number;
}) {
  const points = series
    .map((value, index) => {
      const x = (index / (series.length - 1)) * 100;
      // 4 units of headroom top and bottom so the stroke is never clipped.
      const y = 96 - value * 92;

      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ width: "100%", height, display: "block", overflow: "visible" }}
    >
      {fill ? (
        <polygon
          points={`0,100 ${points} 100,100`}
          fill={withAlpha(color, 0.16)}
        />
      ) : null}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A mini bar chart, last column highlighted as the current period. */
export function MiniBars({
  theme,
  series,
  color,
  height = 28,
  labels,
}: {
  theme: DataTheme;
  series: readonly number[];
  color: string;
  height?: number;
  labels?: readonly string[];
}) {
  const { surface } = theme.tokens;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <div
        aria-hidden="true"
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 3,
          height,
        }}
      >
        {series.map((value, index) => (
          <span
            key={index}
            style={{
              flex: 1,
              height: `${Math.max(12, value * 100)}%`,
              borderRadius: 2,
              backgroundColor:
                index === series.length - 1 ? color : withAlpha(color, 0.28),
            }}
          />
        ))}
      </div>
      {labels ? (
        <div style={{ display: "flex", gap: 3 }}>
          {labels.map((label) => (
            <span
              key={label}
              style={{
                ...theme.type("small", 0.72),
                flex: 1,
                textAlign: "center",
                color: surface.muted,
              }}
            >
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** A progress rail toward a target. */
export function ProgressTrack({
  theme,
  percent,
  color,
  height = 5,
}: {
  theme: DataTheme;
  percent: number;
  color: string;
  height?: number;
}) {
  return (
    <span
      role="img"
      aria-label={`${percent}% of target`}
      style={{
        display: "block",
        width: "100%",
        height,
        borderRadius: 999,
        overflow: "hidden",
        backgroundColor: fieldFill(theme.tokens, 0.75),
      }}
    >
      <span
        style={{
          display: "block",
          width: `${Math.min(100, Math.max(0, percent))}%`,
          height: "100%",
          borderRadius: 999,
          backgroundColor: color,
        }}
      />
    </span>
  );
}

/** A donut gauge with its percentage in the middle. */
export function DonutGauge({
  theme,
  percent,
  color,
  size = 52,
}: {
  theme: DataTheme;
  percent: number;
  color: string;
  size?: number;
}) {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const filled = (Math.min(100, Math.max(0, percent)) / 100) * circumference;

  return (
    <span
      style={{ position: "relative", display: "inline-flex", flexShrink: 0 }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke={fieldFill(theme.tokens, 0.8)}
          strokeWidth={5}
        />
        <circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference - filled}`}
          transform="rotate(-90 20 20)"
        />
      </svg>
      <span
        style={{
          ...theme.type("small", 0.86),
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          fontWeight: 700,
          color: theme.tokens.surface.heading,
        }}
      >
        {percent}%
      </span>
    </span>
  );
}

/**
 * A period-over-period change. The arrow follows the direction, the colour
 * follows whether that direction is *good* — churn rising is not a success —
 * which is the one detail metric widgets most often get wrong.
 */
export function DeltaChip({
  theme,
  delta,
  direction,
  positive,
  style: appearance = "pill",
}: {
  theme: DataTheme;
  delta: string;
  direction: "up" | "down";
  positive: boolean;
  style?: "pill" | "text";
}) {
  const { roles } = theme.tokens;
  const role = positive ? roles.success : roles.error;
  const arrow = direction === "up" ? "▲" : "▼";

  if (appearance === "text") {
    return (
      <span
        style={{
          ...theme.type("small", 0.9),
          fontWeight: 600,
          color: role.base,
          display: "inline-flex",
          alignItems: "center",
          gap: 3,
        }}
      >
        <span aria-hidden="true" style={{ fontSize: "0.7em" }}>
          {arrow}
        </span>
        {delta}
      </span>
    );
  }

  return (
    <span
      style={{
        ...theme.type("small", 0.86),
        display: "inline-flex",
        alignItems: "center",
        gap: 3,
        flexShrink: 0,
        fontWeight: 700,
        padding: "1px 6px",
        borderRadius: 999,
        backgroundColor: role.soft,
        color: role.onSoft,
      }}
    >
      <span aria-hidden="true" style={{ fontSize: "0.7em" }}>
        {arrow}
      </span>
      {delta}
    </span>
  );
}
