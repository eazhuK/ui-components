import type { CSSProperties, ReactNode } from "react";
import {
  fieldFill,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import {
  CalendarIcon,
  ChartIcon,
  DashboardIcon,
  HomeIcon,
  ReportIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from "@/components/ui/icons";
import type {
  ActiveTreatment,
  NavEdge,
  NavIconKey,
  NavTone,
  RadiusToken,
  ShadowToken,
} from "@/features/variants/data/navigation/types";
import { mixHex, readableTextOn, withAlpha } from "@/lib/color";

/**
 * The chrome every navigation specimen is built from.
 *
 * Six tones, five edge treatments and ten active markers, shared by the navbar,
 * the sidebar, the tabs, the breadcrumb, the pagination and the stepper — so a
 * navbar and a set of tabs both marked "underline" are demonstrably the same
 * design decision rather than two lookalikes that drift apart. Each component's
 * own file is then only about what makes that component different.
 */

/**
 * Navigation draws with the same theme the form controls do: the selected
 * palette, the selected type pairing, and the project's radius, density, border
 * and shadow preferences. Aliased rather than rebuilt so a "pill" navbar and a
 * "pill" search field can never round to different values.
 */
export { useFormControlTheme as useNavTheme } from "@/components/preview/formControlTheme";
export type NavTheme = FormControlTheme;

export const NAV_ICONS: Record<
  NavIconKey,
  (props: { style?: CSSProperties }) => ReactNode
> = {
  overview: DashboardIcon,
  invoices: ReportIcon,
  clients: UsersIcon,
  reports: ChartIcon,
  settings: SettingsIcon,
  team: UsersIcon,
  home: HomeIcon,
  calendar: CalendarIcon,
  search: SearchIcon,
};

/**
 * The colours a navigation container and its items are drawn from, resolved once
 * per specimen. Every tone answers the same seven questions, so an item does not
 * need to know whether it is sitting on a white bar or a saturated one — which is
 * what keeps the dark and branded variants legible on every palette.
 */
export interface NavSurface {
  background: string;
  border: string;
  /** Strong text: the active item, the wordmark. */
  heading: string;
  /** Normal item text. */
  body: string;
  /** Secondary text: hints, counts, upcoming steps. */
  muted: string;
  /** Rules between items and around groups. */
  divider: string;
  /** The colour an active marker is drawn in. */
  accent: string;
  /** Text that stays legible on a solid `accent` fill. */
  onAccent: string;
  /** Tinted fill for a quieter active state. */
  softAccent: string;
  /** Text that stays legible on `softAccent`. */
  onSoftAccent: string;
  /** True for the branded and inverted tones, which invert their own contrast. */
  onDark: boolean;
}

export function navSurface(theme: NavTheme, tone: NavTone = "surface"): NavSurface {
  const { surface, roles } = theme.tokens;

  // A saturated or dark bar carries its own contrast: everything on it is a step
  // from the one legible ink toward the bar itself, so no palette can produce
  // grey text on a dark navbar.
  //
  // The steps are mixed rather than made translucent so every value stays an
  // opaque hex — the colour helpers here and in the specimens only read hex, and
  // an `rgba()` handed back to `mixHex` would silently resolve to grey.
  if (tone === "brand" || tone === "inverted") {
    const background =
      tone === "brand" ? roles.primary.base : roles.secondary.base;
    const ink = readableTextOn(background);
    const toward = (weight: number) => mixHex(ink, background, weight);

    return {
      background,
      border: toward(0.84),
      heading: ink,
      body: toward(0.2),
      muted: toward(0.38),
      divider: toward(0.8),
      accent: ink,
      onAccent: background,
      softAccent: toward(0.82),
      onSoftAccent: ink,
      onDark: true,
    };
  }

  const background =
    tone === "canvas"
      ? surface.canvas
      : tone === "sunken"
        ? fieldFill(theme.tokens, 0.55)
        : tone === "transparent"
          ? "transparent"
          : surface.surface;

  return {
    background,
    border: surface.border,
    heading: surface.heading,
    body: surface.body,
    muted: surface.muted,
    divider: surface.border,
    accent: roles.primary.base,
    onAccent: roles.primary.on,
    softAccent: roles.primary.soft,
    onSoftAccent: roles.primary.onSoft,
    onDark: false,
  };
}

/**
 * Paints the selected palette's own page colour behind a specimen, so a dark
 * palette's navigation is never judged against the app's light card.
 *
 * `bleed` is the difference between a bar and a widget: an app bar is drawn
 * edge to edge, a pagination row is drawn inset with the page around it.
 */
export function NavStage({
  theme,
  children,
  bleed = false,
  align = "stretch",
  minHeight = "6rem",
}: {
  theme: NavTheme;
  children: ReactNode;
  bleed?: boolean;
  align?: "stretch" | "center";
  minHeight?: string;
}) {
  const { surface } = theme.tokens;

  return (
    <div
      className="w-full overflow-hidden rounded-lg border"
      style={{
        backgroundColor: surface.canvas,
        borderColor: surface.border,
        padding: bleed ? 0 : 12,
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

/** The box a navigation container is drawn in: fill, rule, corners, depth. */
export function navContainerStyle(
  theme: NavTheme,
  ns: NavSurface,
  options: {
    edge?: NavEdge;
    radius?: RadiusToken;
    maxRadius?: number;
    shadow?: ShadowToken;
  } = {},
): CSSProperties {
  const width = theme.borderWidth;
  const rule = `${width}px solid ${ns.border}`;
  const edge = options.edge ?? "none";

  const base: CSSProperties = {
    backgroundColor: ns.background,
    borderRadius:
      edge === "all" || options.radius
        ? theme.radius(options.radius, options.maxRadius ?? 14)
        : 0,
  };

  if (options.shadow) {
    base.boxShadow = theme.shadow(options.shadow);
  }

  switch (edge) {
    case "bottom":
      base.borderBottom = rule;
      break;
    case "top":
      base.borderTop = rule;
      break;
    case "side":
      base.borderRight = rule;
      break;
    case "all":
      base.border = rule;
      break;
    case "none":
      break;
  }

  return base;
}

/** One item's resolved appearance, active or not. */
export interface NavItemVisual {
  /** Fill, rule and marker for the item's own box. */
  box: CSSProperties;
  /** Text and icon colour. */
  color: string;
  fontWeight: number;
  /**
   * True when the treatment needs a marker slot beside the label. The slot is
   * rendered whether or not the item is active, so nothing shifts when the
   * current page changes.
   */
  dotSlot: boolean;
  active: boolean;
}

/**
 * The active state, in one place. Every treatment marks the item without
 * changing its size — fills and rules only, markers drawn as inset shadows — so
 * a row of items keeps its rhythm and nothing reflows when the page changes.
 */
export function navItemVisual(
  theme: NavTheme,
  ns: NavSurface,
  options: {
    treatment: ActiveTreatment;
    active: boolean;
    radius?: RadiusToken;
    maxRadius?: number;
    /** Thickness of the underline, overline or edge bar. */
    weight?: number;
  },
): NavItemVisual {
  const { treatment, active } = options;
  const bar = options.weight ?? 2;
  const radius = theme.radius(options.radius, options.maxRadius ?? 10);

  const idle: NavItemVisual = {
    box: { borderRadius: radius, backgroundColor: "transparent" },
    color: ns.body,
    fontWeight: 500,
    dotSlot: treatment === "dot",
    active: false,
  };

  if (!active) {
    // Inactive items still reserve the outline's ring so the row cannot reflow
    // when the current item moves.
    if (treatment === "outline") {
      idle.box.border = `${theme.borderWidth}px solid transparent`;
    }

    return idle;
  }

  const visual: NavItemVisual = {
    ...idle,
    box: { borderRadius: radius },
    color: ns.heading,
    fontWeight: 600,
    active: true,
  };

  switch (treatment) {
    case "underline":
      visual.box.boxShadow = `inset 0 -${bar}px 0 0 ${ns.accent}`;
      visual.color = ns.onDark ? ns.heading : ns.accent;
      break;

    case "overline":
      visual.box.boxShadow = `inset 0 ${bar}px 0 0 ${ns.accent}`;
      visual.box.backgroundColor = ns.softAccent;
      visual.color = ns.onSoftAccent;
      break;

    case "edge-bar":
      visual.box.boxShadow = `inset ${bar}px 0 0 0 ${ns.accent}`;
      visual.color = ns.onDark ? ns.heading : ns.accent;
      break;

    case "pill":
      visual.box.backgroundColor = ns.accent;
      visual.box.borderRadius = theme.radius("pill", 999);
      visual.color = ns.onAccent;
      break;

    case "soft":
      visual.box.backgroundColor = ns.softAccent;
      visual.color = ns.onSoftAccent;
      break;

    case "solid":
      visual.box.backgroundColor = ns.accent;
      visual.box.borderRadius = theme.radius(options.radius ?? "subtle", 6);
      visual.color = ns.onAccent;
      break;

    case "outline":
      visual.box.border = `${theme.borderWidth}px solid ${ns.accent}`;
      visual.color = ns.onDark ? ns.heading : ns.accent;
      break;

    case "dot":
      visual.color = ns.heading;
      break;

    case "weight":
      visual.color = ns.heading;
      visual.fontWeight = 700;
      break;

    case "raised":
      visual.box.backgroundColor = theme.tokens.surface.surface;
      visual.box.boxShadow = theme.shadow("soft");
      visual.color = theme.tokens.surface.heading;
      break;
  }

  return visual;
}

/** A glyph sized and coloured for use inside a navigation item. */
export function NavGlyph({
  icon,
  color,
  size = 14,
}: {
  icon: NavIconKey;
  color: string;
  size?: number;
}) {
  const Glyph = NAV_ICONS[icon];

  return <Glyph style={{ width: size, height: size, color, flexShrink: 0 }} />;
}

/** The marker the `dot` treatment draws, kept in the flow even when inactive. */
export function NavDot({
  color,
  active,
  size = 5,
}: {
  color: string;
  active: boolean;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        flexShrink: 0,
        backgroundColor: active ? color : "transparent",
      }}
    />
  );
}

/**
 * Icon, label, count and marker assembled the way the variant asks for. Shared
 * by the navbar, the sidebar and the tabs, which is what makes a "stacked" item
 * mean the same thing in all three.
 */
export function NavItemBody({
  theme,
  ns,
  visual,
  label,
  icon,
  count,
  layout = "row",
  iconSize = 14,
  trailing,
  scale = 1,
}: {
  theme: NavTheme;
  ns: NavSurface;
  visual: NavItemVisual;
  label: string;
  /** Omitted entirely on the text-only variants. */
  icon?: NavIconKey;
  /** Empty string means the item has no count to show. */
  count?: string;
  layout?: "row" | "stack";
  iconSize?: number;
  trailing?: ReactNode;
  scale?: number;
}) {
  return (
    <span
      style={{
        display: "flex",
        flexDirection: layout === "stack" ? "column" : "row",
        alignItems: "center",
        gap: layout === "stack" ? 3 : 6,
        minWidth: 0,
      }}
    >
      {visual.dotSlot ? (
        <NavDot color={ns.accent} active={visual.active} />
      ) : null}
      {icon ? <NavGlyph icon={icon} color={visual.color} size={iconSize} /> : null}
      <span
        style={{
          ...theme.type("button", scale),
          fontWeight: visual.fontWeight,
          color: visual.color,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      {count ? (
        <NavCount theme={theme} ns={ns} visual={visual}>
          {count}
        </NavCount>
      ) : null}
      {trailing}
    </span>
  );
}

/** A count beside a label. Takes its colour from the item it belongs to. */
export function NavCount({
  theme,
  ns,
  visual,
  children,
}: {
  theme: NavTheme;
  ns: NavSurface;
  visual: NavItemVisual;
  children: ReactNode;
}) {
  // On a filled active item the count has to read against the fill, so it
  // borrows the item's own ink at low alpha rather than the surface tint.
  const filled =
    visual.active &&
    (visual.box.backgroundColor === ns.accent ||
      visual.box.backgroundColor === ns.softAccent);

  return (
    <span
      style={{
        ...theme.type("small", 0.88),
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 16,
        padding: "0 4px",
        borderRadius: 999,
        flexShrink: 0,
        lineHeight: 1.5,
        backgroundColor: filled
          ? withAlpha(visual.color, 0.18)
          : mixHex(ns.divider, ns.background, 0.35),
        color: filled ? visual.color : ns.muted,
      }}
    >
      {children}
    </span>
  );
}

/** The product wordmark, as it appears in a bar or at the top of a sidebar. */
export function NavBrand({
  theme,
  ns,
  label,
  mark,
  markOnly = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  label: string;
  mark: string;
  markOnly?: boolean;
}) {
  const badge = (
    <span
      aria-hidden="true"
      style={{
        ...theme.type("small", 0.95),
        display: "grid",
        placeItems: "center",
        width: 18,
        height: 18,
        flexShrink: 0,
        fontWeight: 700,
        borderRadius: theme.radius("subtle", 6),
        backgroundColor: ns.onDark ? ns.softAccent : ns.accent,
        color: ns.onDark ? ns.heading : ns.onAccent,
      }}
    >
      {mark}
    </span>
  );

  if (markOnly) return badge;

  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        minWidth: 0,
        flexShrink: 0,
      }}
    >
      {badge}
      <span
        style={{
          ...theme.type("button", 0.95),
          fontWeight: 700,
          color: ns.heading,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </span>
  );
}

/**
 * A hint of page content beneath a bar or beside a rail, so navigation chrome
 * reads as surrounding something rather than floating on its own.
 */
export function NavPageStub({
  theme,
  lines = 2,
  padded = true,
}: {
  theme: NavTheme;
  lines?: number;
  padded?: boolean;
}) {
  const { surface } = theme.tokens;

  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        padding: padded ? "10px 12px 4px" : "8px 0 0",
        flex: 1,
      }}
    >
      {Array.from({ length: lines }, (_, index) => (
        <span
          key={index}
          style={{
            height: 4,
            borderRadius: 999,
            width: index === 0 ? "58%" : "80%",
            backgroundColor: withAlpha(surface.muted, index === 0 ? 0.32 : 0.18),
          }}
        />
      ))}
    </div>
  );
}

/** The one call-to-action a bar carries, drawn as a filled accent button. */
export function NavAction({
  theme,
  ns,
  label,
  compact = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  label: string;
  compact?: boolean;
}) {
  return (
    <span
      style={{
        ...theme.type("button", 0.88),
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        padding: compact ? "3px 8px" : "4px 10px",
        borderRadius: theme.radius(undefined, 999),
        backgroundColor: ns.onDark ? ns.softAccent : ns.accent,
        color: ns.onDark ? ns.heading : ns.onAccent,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}
