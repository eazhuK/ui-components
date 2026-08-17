import type { CSSProperties, ReactNode } from "react";
import {
  fieldFill,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import type {
  DensityToken,
  FieldLabel,
  FieldState,
  FieldSurface,
  RadiusToken,
} from "@/features/variants/data/formControls/types";
import { mixHex, withAlpha } from "@/lib/color";

/**
 * The chrome every form-control specimen is built from.
 *
 * Nine box treatments, four label placements and one stage, shared by all ten
 * controls — so a text input, a select and a date field styled "filled" are
 * demonstrably the same design decision rather than three lookalikes that drift
 * apart. Each control's own file is then only about what makes that control
 * different.
 */

/**
 * Paints the selected palette's own surface behind a specimen. Without it a dark
 * palette's controls would be judged on the app's light card, which is exactly
 * the comparison nobody wants to make.
 */
export function SpecimenStage({
  theme,
  children,
  align = "stretch",
}: {
  theme: FormControlTheme;
  children: ReactNode;
  align?: "stretch" | "center";
}) {
  const { surface } = theme.tokens;

  return (
    <div
      className="w-full overflow-hidden rounded-lg border p-3"
      style={{
        backgroundColor: surface.surface,
        borderColor: surface.border,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "stretch",
        justifyContent: "center",
        minHeight: "5.5rem",
      }}
    >
      {children}
    </div>
  );
}

/** The shape shared by every field-like control's spec. */
export interface FieldChrome {
  surface: FieldSurface;
  radius?: RadiusToken;
  density?: DensityToken;
  label?: FieldLabel;
  state?: FieldState;
}

/** The line colour a box is outlined with, once state is taken into account. */
export function accentFor(
  theme: FormControlTheme,
  state: FieldState = "default",
): string {
  const { roles } = theme.tokens;

  if (state === "error") return roles.error.base;
  if (state === "focused") return roles.primary.base;

  return theme.tokens.surface.border;
}

/**
 * The box a value sits in. Every surface returns the same *outer* size so the
 * ten cards of a control line up in the grid — only the treatment changes.
 */
export function fieldBoxStyle(
  theme: FormControlTheme,
  options: FieldChrome & { maxRadius?: number },
): CSSProperties {
  const { surface, roles } = theme.tokens;
  const state = options.state ?? "default";
  const line = accentFor(theme, state);
  const radius = theme.radius(options.radius, options.maxRadius);
  const width = theme.borderWidth;
  const shadows: string[] = [];

  // The focus ring is the same halo everywhere, so "focused" reads as one
  // decision across the whole system rather than per-control invention.
  if (state !== "default") {
    const ring = state === "error" ? roles.error.base : roles.primary.base;
    shadows.push(`0 0 0 3px ${withAlpha(ring, 0.2)}`);
  }

  const base: CSSProperties = {
    borderRadius: radius,
    color: surface.heading,
    transition: "border-color 150ms ease, box-shadow 150ms ease",
  };

  switch (options.surface) {
    case "outline":
      Object.assign(base, {
        backgroundColor: surface.surface,
        border: `${width}px solid ${line}`,
      });
      break;

    case "filled":
      // Material's filled field: a tinted slab with a weighted bottom rule and
      // square-ish feet, so the underline reads as the input's baseline.
      Object.assign(base, {
        backgroundColor: fieldFill(theme.tokens),
        border: `${width}px solid transparent`,
        borderBottom: `2px solid ${state === "default" ? surface.muted : line}`,
        borderRadius: `${radius}px ${radius}px 2px 2px`,
      });
      break;

    case "fill":
      Object.assign(base, {
        backgroundColor: fieldFill(theme.tokens),
        border: `${width}px solid ${state === "default" ? "transparent" : line}`,
      });
      break;

    case "underline":
      Object.assign(base, {
        backgroundColor: "transparent",
        border: "none",
        borderBottom: `${width}px solid ${state === "default" ? surface.muted : line}`,
        borderRadius: 0,
      });
      break;

    case "soft":
      Object.assign(base, {
        backgroundColor: roles.primary.soft,
        border: `${width}px solid ${state === "default" ? "transparent" : line}`,
      });
      break;

    case "inset":
      Object.assign(base, {
        backgroundColor: fieldFill(theme.tokens, 0.65),
        border: `${width}px solid ${line}`,
      });
      shadows.unshift(`inset 0 2px 3px ${withAlpha(surface.heading, 0.12)}`);
      break;

    case "ghost":
      // Nothing until it is touched — the inline-edit pattern.
      Object.assign(base, {
        backgroundColor: state === "default" ? "transparent" : surface.surface,
        border: `${width}px solid ${state === "default" ? "transparent" : line}`,
      });
      break;

    case "thick":
      Object.assign(base, {
        backgroundColor: surface.surface,
        border: `2px solid ${state === "default" ? surface.heading : line}`,
      });
      break;

    case "dashed":
      Object.assign(base, {
        backgroundColor: "transparent",
        border: `${width}px dashed ${state === "default" ? surface.muted : line}`,
      });
      break;

    case "elevated":
      Object.assign(base, {
        backgroundColor: surface.surface,
        border: `${width}px solid ${mixHex(surface.border, surface.surface, 0.4)}`,
      });
      shadows.push(theme.shadow("raised") ?? "");
      break;
  }

  const boxShadow = shadows.filter(Boolean).join(", ");

  return boxShadow ? { ...base, boxShadow } : base;
}

/** Padding for a field box, from the variant's density (or the project's). */
export function fieldPadding(
  theme: FormControlTheme,
  options: FieldChrome,
): CSSProperties {
  const { y, x } = theme.density(options.density);
  // An underline has no side walls to pad against, so it only keeps a hair of
  // inset — otherwise the value floats away from the label above it.
  const inline = options.surface === "underline" ? 2 : x;

  return { padding: `${y}px ${inline}px` };
}

/**
 * Label, box and helper text assembled in the placement the variant asks for.
 * Controls pass their own value row as `children`; everything around it is the
 * same for all six field-shaped controls.
 */
export function FieldFrame({
  theme,
  chrome,
  label,
  helper,
  helperTone = "muted",
  children,
  boxStyle,
  className,
}: {
  theme: FormControlTheme;
  chrome: FieldChrome;
  label: string;
  helper?: string | null;
  helperTone?: "muted" | "error" | "success";
  children: ReactNode;
  /** Extra styles merged onto the box, e.g. a fixed height for a textarea. */
  boxStyle?: CSSProperties;
  className?: string;
}) {
  const { surface, roles } = theme.tokens;
  const placement: FieldLabel = chrome.label ?? "above";
  const { gap } = theme.density(chrome.density);
  const state = chrome.state ?? "default";

  const helperColor =
    helperTone === "error"
      ? roles.error.base
      : helperTone === "success"
        ? roles.success.base
        : surface.muted;

  const box = (
    <div
      style={{
        ...fieldBoxStyle(theme, chrome),
        ...fieldPadding(theme, chrome),
        ...boxStyle,
        position: "relative",
      }}
    >
      {/* Filled fields carry the floating label inside the slab; outlined ones
          notch it into the top border, which is handled below. */}
      {placement === "floating" && chrome.surface === "filled" ? (
        <FloatingLabelInside theme={theme} label={label} state={state} />
      ) : null}
      {children}
    </div>
  );

  const withNotch =
    placement === "floating" && chrome.surface !== "filled" ? (
      <div style={{ position: "relative" }}>
        {box}
        <FloatingLabelNotch theme={theme} label={label} state={state} />
      </div>
    ) : (
      box
    );

  if (placement === "inline") {
    return (
      <div
        className={className}
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 7.5rem) minmax(0, 1fr)",
          alignItems: "center",
          columnGap: 12,
          rowGap: gap,
        }}
      >
        <span style={{ ...theme.type("label"), color: surface.body }}>
          {label}
        </span>
        <div>{withNotch}</div>
        {helper ? (
          <>
            <span />
            <span style={{ ...theme.type("small"), color: helperColor }}>
              {helper}
            </span>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{ display: "flex", flexDirection: "column", gap }}
    >
      {placement === "above" ? (
        <span style={{ ...theme.type("label"), color: surface.body }}>
          {label}
        </span>
      ) : null}
      {withNotch}
      {helper ? (
        <span style={{ ...theme.type("small"), color: helperColor }}>
          {helper}
        </span>
      ) : null}
    </div>
  );
}

/** The label riding the top border of an outlined field. */
function FloatingLabelNotch({
  theme,
  label,
  state,
}: {
  theme: FormControlTheme;
  label: string;
  state: FieldState;
}) {
  const { surface, roles } = theme.tokens;

  return (
    <span
      style={{
        ...theme.type("small"),
        position: "absolute",
        top: 0,
        left: 10,
        transform: "translateY(-52%)",
        padding: "0 4px",
        backgroundColor: surface.surface,
        color:
          state === "error"
            ? roles.error.base
            : state === "focused"
              ? roles.primary.base
              : surface.muted,
      }}
    >
      {label}
    </span>
  );
}

/** The shrunken label stacked above the value inside a filled field. */
function FloatingLabelInside({
  theme,
  label,
  state,
}: {
  theme: FormControlTheme;
  label: string;
  state: FieldState;
}) {
  const { surface, roles } = theme.tokens;

  return (
    <span
      style={{
        ...theme.type("small", 0.92),
        display: "block",
        marginBottom: 1,
        color:
          state === "error"
            ? roles.error.base
            : state === "focused"
              ? roles.primary.base
              : surface.muted,
      }}
    >
      {label}
    </span>
  );
}

/** The value line inside a box, plus optional adornments on either side. */
export function ValueRow({
  theme,
  value,
  muted = false,
  leading,
  trailing,
  align = "center",
}: {
  theme: FormControlTheme;
  value: ReactNode;
  /** Renders the value as a placeholder rather than as entered text. */
  muted?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  align?: "center" | "start";
}) {
  const { surface } = theme.tokens;

  return (
    <span
      style={{
        display: "flex",
        alignItems: align === "start" ? "flex-start" : "center",
        gap: 8,
        minWidth: 0,
      }}
    >
      {leading}
      <span
        style={{
          ...theme.type("paragraph"),
          color: muted ? surface.muted : surface.heading,
          flex: 1,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </span>
      {trailing}
    </span>
  );
}

/** A glyph sized and coloured for use inside a field. */
export function FieldGlyph({
  theme,
  icon: Icon,
  tone = "muted",
  size = 15,
}: {
  theme: FormControlTheme;
  icon: (props: { style?: CSSProperties }) => ReactNode;
  tone?: "muted" | "primary" | "heading" | "error";
  size?: number;
}) {
  const { surface, roles } = theme.tokens;
  const color =
    tone === "primary"
      ? roles.primary.base
      : tone === "heading"
        ? surface.heading
        : tone === "error"
          ? roles.error.base
          : surface.muted;

  return <Icon style={{ width: size, height: size, color, flexShrink: 0 }} />;
}
