import type { CSSProperties, ReactNode } from "react";
import type { FormControlTheme } from "@/components/preview/formControlTheme";
import {
  CheckCircleIcon,
  CloseIcon,
  ErrorIcon,
  InfoIcon,
  SparkIcon,
  WarningIcon,
} from "@/components/ui/icons";
import type {
  AccentEdge,
  RadiusToken,
  Scrim,
  ShadowToken,
  StatusEmphasis,
  StatusTone,
} from "@/features/variants/data/feedback/types";
import { mixHex, readableTextOn, withAlpha } from "@/lib/color";

/**
 * The chrome every feedback and overlay specimen is built from.
 *
 * Six status tones and six emphases, shared by the alert, the toast, the
 * tooltip, the modal, the drawer, the accordion, the loading states and the
 * progress indicators — so an alert and a toast both marked "solid" are
 * demonstrably the same design decision rather than two lookalikes that drift
 * apart. Each component's own file is then only about what makes that component
 * different.
 *
 * The overlays are the reason this file has a `ViewportStage`. A modal preview
 * that used real overlay mechanics — fixed positioning, a portal, a full-page
 * scrim — would take over the configurator the moment a card scrolled into
 * view. Everything here is drawn *inside* a bounded, clipped, pointer-inert box
 * instead, so ten modals can sit in one grid and none of them can escape its
 * card.
 */

/**
 * Feedback draws with the same theme the form controls and the navigation do:
 * the selected palette, the selected type pairing, and the project's radius,
 * density, border and shadow preferences. Aliased rather than rebuilt so a
 * "rounded" modal and a "rounded" text input can never round to different
 * values.
 */
export { useFormControlTheme as useFeedbackTheme } from "@/components/preview/formControlTheme";
export type FeedbackTheme = FormControlTheme;

/** Alignment of an overlay inside the viewport it is drawn in. */
export type PlaceAxis = "start" | "center" | "end" | "stretch";

export const STATUS_ICONS: Record<
  StatusTone,
  (props: { style?: CSSProperties }) => ReactNode
> = {
  neutral: InfoIcon,
  info: InfoIcon,
  success: CheckCircleIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  brand: SparkIcon,
};

/** The four values a status role resolves to, whichever tone was asked for. */
interface StatusRole {
  base: string;
  soft: string;
  onSoft: string;
  on: string;
}

function statusRole(theme: FeedbackTheme, tone: StatusTone): StatusRole {
  const { roles, surface } = theme.tokens;

  switch (tone) {
    case "info":
      return roles.information;
    case "success":
      return roles.success;
    case "warning":
      return roles.warning;
    case "error":
      return roles.error;
    case "brand":
      return roles.primary;
    case "neutral":
      // Neutral is not a palette role: it is the chrome itself, so it borrows
      // the surface's own ink and a fill mixed from the surface's border.
      return {
        base: surface.body,
        soft: mixHex(surface.border, surface.surface, 0.55),
        onSoft: surface.heading,
        on: readableTextOn(surface.body),
      };
  }
}

/**
 * The colours a feedback container and its contents are drawn from, resolved
 * once per specimen. Every emphasis answers the same questions, so a message
 * body does not need to know whether it is sitting on a tint, on a saturated
 * fill or on the plain card — which is what keeps the solid and inverted
 * variants legible on every palette, light or dark.
 */
export interface StatusPaint {
  background: string;
  border: string;
  /** Zero on the emphases that carry no rule, so the box size never changes. */
  borderWidth: number;
  /** Strong text: the message title. */
  heading: string;
  /** Normal message text. */
  body: string;
  /** Secondary text: timestamps, hints, counts. */
  muted: string;
  /** Colour the status glyph is drawn in. */
  icon: string;
  /** Fill for an icon holder, and the ink that stays legible on it. */
  badge: string;
  onBadge: string;
  /** The colour edges, rails and primary actions are drawn in. */
  accent: string;
  /** Text that stays legible on a solid `accent` fill. */
  onAccent: string;
  /** True for the solid and inverted emphases, which invert their own contrast. */
  onDark: boolean;
}

export function statusPaint(
  theme: FeedbackTheme,
  tone: StatusTone,
  emphasis: StatusEmphasis = "soft",
): StatusPaint {
  const { surface, roles } = theme.tokens;
  const role = statusRole(theme, tone);

  // A saturated or dark container carries its own contrast: everything on it is
  // a step from the one legible ink toward the container itself, so no palette
  // can produce grey text on a filled alert. Steps are mixed rather than made
  // translucent so every value stays an opaque hex — the colour helpers only
  // read hex, and an `rgba()` handed back to `mixHex` resolves to grey.
  if (emphasis === "solid" || emphasis === "inverted") {
    const background = emphasis === "solid" ? role.base : roles.secondary.base;
    const ink = readableTextOn(background);
    const toward = (weight: number) => mixHex(ink, background, weight);

    return {
      background,
      border: toward(0.8),
      borderWidth: 0,
      heading: ink,
      body: toward(0.16),
      muted: toward(0.36),
      // On a dark bar the status keeps a hint of its own hue; on a solid bar of
      // that hue it would vanish, so there it is simply the ink.
      icon: emphasis === "inverted" ? mixHex(role.base, ink, 0.4) : ink,
      badge: toward(0.78),
      onBadge: ink,
      accent: ink,
      onAccent: background,
      onDark: true,
    };
  }

  const plain = {
    heading: surface.heading,
    body: surface.body,
    muted: surface.muted,
    icon: role.base,
    badge: role.soft,
    onBadge: role.onSoft,
    accent: role.base,
    onAccent: role.on,
    onDark: false,
  };

  switch (emphasis) {
    case "soft":
      return {
        ...plain,
        background: role.soft,
        border: mixHex(role.base, role.soft, 0.72),
        borderWidth: 0,
        heading: role.onSoft,
        body: mixHex(role.onSoft, role.soft, 0.2),
        muted: mixHex(role.onSoft, role.soft, 0.42),
        icon: role.onSoft,
        badge: role.base,
        onBadge: role.on,
      };

    case "outline":
      return {
        ...plain,
        background: surface.surface,
        border: role.base,
        borderWidth: theme.borderWidth,
      };

    case "surface":
      return {
        ...plain,
        background: surface.surface,
        border: surface.border,
        borderWidth: theme.borderWidth,
      };

    case "bare":
      return {
        ...plain,
        background: "transparent",
        border: "transparent",
        borderWidth: 0,
      };
  }
}

/** The box a feedback container is drawn in: fill, rule, corners, depth, edge. */
export function panelStyle(
  theme: FeedbackTheme,
  paint: StatusPaint,
  options: {
    radius?: RadiusToken;
    maxRadius?: number;
    shadow?: ShadowToken;
    /** A thicker rule along one side, in the status colour. */
    edge?: AccentEdge;
    edgeWidth?: number;
  } = {},
): CSSProperties {
  const style: CSSProperties = {
    backgroundColor: paint.background,
    borderRadius: theme.radius(options.radius, options.maxRadius ?? 12),
  };

  if (paint.borderWidth > 0) {
    style.border = `${paint.borderWidth}px solid ${paint.border}`;
  }

  if (options.shadow) {
    style.boxShadow = theme.shadow(options.shadow, paint.accent);
  }

  const edgeWidth = options.edgeWidth ?? 3;

  if (options.edge === "left") {
    style.borderLeft = `${edgeWidth}px solid ${paint.accent}`;
  } else if (options.edge === "top") {
    style.borderTop = `${edgeWidth}px solid ${paint.accent}`;
  }

  return style;
}

/** A hairline in the container's own palette, for headers and footers. */
export function dividerStyle(theme: FeedbackTheme, paint: StatusPaint): string {
  return `${theme.borderWidth}px solid ${
    paint.onDark ? paint.border : theme.tokens.surface.border
  }`;
}

/**
 * Paints the selected palette's own page colour behind a specimen, so a dark
 * palette's feedback is never judged against the app's light card.
 *
 * The in-page components — alert, accordion, progress, loading — use this. The
 * overlays use {@link ViewportStage} instead, because they have to be shown
 * against something they are covering.
 */
export function FeedbackStage({
  theme,
  children,
  minHeight = "6rem",
  align = "stretch",
  padded = true,
}: {
  theme: FeedbackTheme;
  children: ReactNode;
  minHeight?: string;
  align?: "stretch" | "center";
  padded?: boolean;
}) {
  const { surface } = theme.tokens;

  return (
    <div
      className="w-full overflow-hidden rounded-lg border"
      style={{
        backgroundColor: surface.canvas,
        borderColor: surface.border,
        padding: padded ? 12 : 0,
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

/**
 * A miniature, self-contained app viewport for the overlay specimens.
 *
 * This is the safety boundary for the modal and drawer catalogues. The box is
 * `position: relative` and `overflow: hidden`, so an overlay drawn at
 * `position: absolute` inside it is clipped to the card; it is
 * `pointer-events: none`, so nothing inside can be clicked, focused or
 * dismissed; and it paints its own faux page, so the overlay is judged against
 * something it is actually covering. No portal, no fixed positioning, no state
 * — ten of these sit in a grid and behave exactly like ten static pictures.
 */
export function ViewportStage({
  theme,
  scrim = "dim",
  height = "10rem",
  padding = 10,
  x = "center",
  y = "center",
  page = "app",
  children,
}: {
  theme: FeedbackTheme;
  scrim?: Scrim;
  height?: string;
  /** Inset between the viewport edge and the overlay. Zero for flush panels. */
  padding?: number;
  x?: PlaceAxis;
  y?: PlaceAxis;
  page?: MiniPageKind;
  children: ReactNode;
}) {
  const { surface } = theme.tokens;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
        borderRadius: 10,
        border: `1px solid ${surface.border}`,
        backgroundColor: surface.canvas,
        // Belt and braces: the preview is inert and cannot paint outside itself
        // however a variant is specced.
        isolation: "isolate",
        pointerEvents: "none",
      }}
    >
      <MiniPage theme={theme} kind={page} />
      <ScrimLayer theme={theme} scrim={scrim} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          justifyItems: x,
          alignItems: y,
          padding,
          minWidth: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export type MiniPageKind = "app" | "list" | "none";

/**
 * The page an overlay is covering, drawn quietly enough that it never competes
 * with the overlay itself but clearly enough that a scrim has something to act
 * on.
 */
export function MiniPage({
  theme,
  kind = "app",
}: {
  theme: FeedbackTheme;
  kind?: MiniPageKind;
}) {
  const { surface } = theme.tokens;

  if (kind === "none") return null;

  const line = (width: string, strength: number, key: number) => (
    <span
      key={key}
      style={{
        height: 4,
        width,
        borderRadius: 999,
        backgroundColor: withAlpha(surface.muted, strength),
      }}
    />
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        backgroundColor: surface.canvas,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "7px 10px",
          backgroundColor: surface.surface,
          borderBottom: `1px solid ${surface.border}`,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 3,
            backgroundColor: withAlpha(theme.tokens.roles.primary.base, 0.5),
          }}
        />
        {line("30%", 0.3, 1)}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: kind === "list" ? 7 : 6,
          padding: "10px 10px",
        }}
      >
        {kind === "list"
          ? [0, 1, 2, 3].map((index) => (
              <span
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    flexShrink: 0,
                    backgroundColor: withAlpha(surface.muted, 0.18),
                  }}
                />
                {line(index % 2 === 0 ? "62%" : "48%", 0.18, index)}
              </span>
            ))
          : [
              line("46%", 0.28, 0),
              line("86%", 0.16, 1),
              line("74%", 0.16, 2),
              line("58%", 0.16, 3),
            ]}
      </div>
    </div>
  );
}

function ScrimLayer({
  theme,
  scrim,
}: {
  theme: FeedbackTheme;
  scrim: Scrim;
}) {
  const { surface } = theme.tokens;

  if (scrim === "none") return null;

  const style: CSSProperties = { position: "absolute", inset: 0 };

  if (scrim === "blur") {
    style.backgroundColor = withAlpha(surface.heading, 0.16);
    style.backdropFilter = "blur(2.5px)";
  } else {
    style.backgroundColor = withAlpha(
      surface.heading,
      scrim === "dark" ? 0.56 : 0.34,
    );
  }

  return <div aria-hidden="true" style={style} />;
}

/** The status glyph, sized and coloured for the container it sits in. */
export function StatusGlyph({
  tone,
  color,
  size = 15,
}: {
  tone: StatusTone;
  color: string;
  size?: number;
}) {
  const Glyph = STATUS_ICONS[tone];

  return <Glyph style={{ width: size, height: size, color, flexShrink: 0 }} />;
}

/** A filled holder for the status glyph: the loudest way to carry a status. */
export function IconBadge({
  theme,
  paint,
  tone,
  size = 26,
  shape = "circle",
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  tone: StatusTone;
  size?: number;
  shape?: "circle" | "square";
}) {
  return (
    <span
      style={{
        display: "grid",
        placeItems: "center",
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: shape === "circle" ? 999 : theme.radius("subtle", 8),
        backgroundColor: paint.badge,
      }}
    >
      <StatusGlyph
        tone={tone}
        color={paint.onBadge}
        size={Math.round(size * 0.56)}
      />
    </span>
  );
}

/** Title over body, in the container's own inks. The shape most messages take. */
export function MessageText({
  theme,
  paint,
  title,
  body,
  align = "start",
  titleScale = 0.94,
  bodyScale = 0.92,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  /** Omitted on the single-line variants, where the body carries everything. */
  title?: string;
  body?: string;
  align?: "start" | "center";
  titleScale?: number;
  bodyScale?: number;
}) {
  return (
    <span
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: 0,
        textAlign: align === "center" ? "center" : "left",
        alignItems: align === "center" ? "center" : "flex-start",
      }}
    >
      {title ? (
        <span
          style={{
            ...theme.type("label", titleScale),
            fontWeight: 650,
            color: paint.heading,
          }}
        >
          {title}
        </span>
      ) : null}
      {body ? (
        <span style={{ ...theme.type("small", bodyScale), color: paint.body }}>
          {body}
        </span>
      ) : null}
    </span>
  );
}

/**
 * An action inside a feedback container. It reads its colours from the
 * container's own paint, so the same button is legible on a tint, on a
 * saturated fill and on a dark sheet without the caller doing the arithmetic.
 */
export function ActionButton({
  theme,
  paint,
  label,
  kind = "primary",
  radius,
  compact = false,
  block = false,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  label: string;
  kind?: "primary" | "secondary" | "ghost";
  radius?: RadiusToken;
  compact?: boolean;
  /** Fills the width it is given — the stacked and full-width footers. */
  block?: boolean;
}) {
  const style: CSSProperties = {
    ...theme.type("button", compact ? 0.82 : 0.86),
    width: block ? "100%" : undefined,
    display: block ? "flex" : "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    whiteSpace: "nowrap",
    fontWeight: 600,
    padding: compact ? "3px 8px" : "5px 11px",
    borderRadius: theme.radius(radius, 10),
    border: `${theme.borderWidth}px solid transparent`,
  };

  switch (kind) {
    case "primary":
      style.backgroundColor = paint.accent;
      style.color = paint.onAccent;
      break;

    case "secondary":
      style.backgroundColor = "transparent";
      style.borderColor = paint.onDark
        ? paint.border
        : theme.tokens.surface.border;
      style.color = paint.heading;
      break;

    case "ghost":
      style.backgroundColor = "transparent";
      style.color = paint.onDark ? paint.body : paint.accent;
      break;
  }

  return <span style={style}>{label}</span>;
}

/** The dismiss affordance every overlay and most messages carry. */
export function CloseGlyph({
  color,
  size = 13,
}: {
  color: string;
  size?: number;
}) {
  return (
    <CloseIcon style={{ width: size, height: size, color, flexShrink: 0 }} />
  );
}

/**
 * A measured arc. Shared by the determinate loading state and the ring progress
 * variants, so the two cannot end up as two different circles.
 */
export function ProgressRing({
  percent,
  color,
  trackColor,
  size = 44,
  thickness = 4,
  children,
}: {
  percent: number;
  color: string;
  trackColor: string;
  size?: number;
  thickness?: number;
  /** Usually the figure itself, centred in the arc. */
  children?: ReactNode;
}) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const centre = size / 2;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-grid",
        placeItems: "center",
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={centre}
          cy={centre}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={thickness}
        />
        <circle
          cx={centre}
          cy={centre}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={`${(circumference * percent) / 100} ${circumference}`}
          transform={`rotate(-90 ${centre} ${centre})`}
        />
      </svg>
      {children}
    </span>
  );
}

/**
 * A filled rail on a track. Shared by the progress bars, the toast's
 * auto-dismiss timer and the indeterminate loading bar, so "the bar" is one
 * decision rather than three.
 */
export function Track({
  percent,
  color,
  trackColor,
  height = 6,
  radius = 999,
  /** Renders the rail as a moving sliver rather than as a measured value. */
  indeterminate = false,
  fillStyle,
}: {
  percent: number;
  color: string;
  trackColor: string;
  height?: number;
  radius?: number;
  indeterminate?: boolean;
  fillStyle?: CSSProperties;
}) {
  return (
    <span
      style={{
        display: "block",
        width: "100%",
        height,
        borderRadius: radius,
        backgroundColor: trackColor,
        overflow: "hidden",
      }}
    >
      <span
        className={indeterminate ? "animate-pulse" : undefined}
        style={{
          display: "block",
          height: "100%",
          width: indeterminate ? "42%" : `${percent}%`,
          marginLeft: indeterminate ? "18%" : 0,
          borderRadius: radius,
          backgroundColor: color,
          ...fillStyle,
        }}
      />
    </span>
  );
}
