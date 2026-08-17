import type { CSSProperties } from "react";
import {
  FeedbackStage,
  StatusGlyph,
  panelStyle,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import type {
  TooltipPlacement,
  TooltipSpec,
} from "@/features/variants/data/feedback/tooltipVariants";
import { withAlpha } from "@/lib/color";

/**
 * One tooltip variant, always drawn attached to the same trigger.
 *
 * A tip floating on its own is just a small dark box; what is being chosen here
 * is the relationship to the control — which side it opens on, how far it sits
 * from it, and whether a pointer joins the two. So the trigger is part of every
 * preview, and the tip is laid out beside it in normal flow rather than pinned
 * over it, which keeps ten of them from clipping each other in a grid.
 */

const SAMPLE = FEEDBACK_SAMPLE.tooltip;
const GAP = 7;

export function TooltipSpecimen({ spec }: { spec: TooltipSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, spec.emphasis);
  const { y, x } = theme.density(spec.density);
  const vertical = spec.placement === "top" || spec.placement === "bottom";
  const tipFirst = spec.placement === "top" || spec.placement === "left";

  const tip = (
    <span style={{ position: "relative", display: "inline-flex", maxWidth: "100%" }}>
      <span
        style={{
          ...panelStyle(theme, paint, {
            radius: spec.radius,
            maxRadius: 10,
            shadow: spec.shadow,
          }),
          display: "inline-flex",
          alignItems: spec.title ? "flex-start" : "center",
          gap: 6,
          padding: `${Math.max(4, y - 1)}px ${Math.max(7, x - 1)}px`,
          // A wrapping tip fills the stage rather than claiming a fixed width,
          // so it can never be clipped by the card it is previewed in.
          width: spec.wide && vertical ? "100%" : undefined,
          maxWidth: "100%",
          minWidth: 0,
        }}
      >
        {spec.icon ? (
          <span style={{ display: "flex", paddingTop: spec.title ? 1 : 0 }}>
            <StatusGlyph tone={spec.tone} color={paint.icon} size={13} />
          </span>
        ) : null}

        <span
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            minWidth: 0,
          }}
        >
          {spec.title ? (
            <span
              style={{
                ...theme.type("small", 0.92),
                fontWeight: 650,
                color: paint.heading,
              }}
            >
              {SAMPLE.title}
            </span>
          ) : null}
          <span
            style={{
              ...theme.type("small", 0.88),
              color: spec.title ? paint.body : paint.heading,
              whiteSpace: spec.wide ? "normal" : "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {spec.tone === "error"
              ? SAMPLE.error
              : spec.wide
                ? SAMPLE.long
                : SAMPLE.text}
          </span>
        </span>

        {spec.shortcut ? (
          <span
            style={{
              ...theme.type("small", 0.8),
              flexShrink: 0,
              padding: "1px 5px",
              borderRadius: 4,
              backgroundColor: withAlpha(paint.heading, 0.16),
              color: paint.heading,
            }}
          >
            {SAMPLE.shortcut}
          </span>
        ) : null}
      </span>

      {spec.arrow ? (
        <Arrow theme={theme} paint={paint} placement={spec.placement} />
      ) : null}
    </span>
  );

  const trigger = <Trigger theme={theme} />;

  return (
    <FeedbackStage theme={theme} minHeight="6.5rem" align="center">
      <span
        style={{
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: GAP,
          maxWidth: "100%",
          minWidth: 0,
        }}
      >
        {tipFirst ? tip : trigger}
        {tipFirst ? trigger : tip}
      </span>
    </FeedbackStage>
  );
}

/** The control the tip explains. Same on every card, so only the tip varies. */
function Trigger({ theme }: { theme: FeedbackTheme }) {
  const { surface } = theme.tokens;

  return (
    <span
      style={{
        ...theme.type("small", 0.92),
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        flexShrink: 0,
        color: surface.body,
        borderBottom: `1px dotted ${surface.muted}`,
        paddingBottom: 1,
      }}
    >
      {SAMPLE.trigger}
      <span
        aria-hidden="true"
        style={{
          display: "grid",
          placeItems: "center",
          width: 12,
          height: 12,
          borderRadius: 999,
          fontSize: 9,
          lineHeight: 1,
          fontWeight: 700,
          backgroundColor: withAlpha(surface.muted, 0.22),
          color: surface.muted,
        }}
      >
        ?
      </span>
    </span>
  );
}

/**
 * The pointer, drawn as a rotated square so it inherits the tip's fill and — on
 * the outlined variants — the two edges of its rule that actually show.
 */
function Arrow({
  theme,
  paint,
  placement,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  placement: TooltipPlacement;
}) {
  const size = 6;
  const rule =
    paint.borderWidth > 0
      ? `${paint.borderWidth}px solid ${paint.border}`
      : undefined;

  const style: CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    backgroundColor: paint.background,
    transform: "rotate(45deg)",
    boxShadow: undefined,
  };

  switch (placement) {
    case "top":
      Object.assign(style, {
        bottom: -size / 2,
        left: "50%",
        marginLeft: -size / 2,
        borderRight: rule,
        borderBottom: rule,
      });
      break;
    case "bottom":
      Object.assign(style, {
        top: -size / 2,
        left: "50%",
        marginLeft: -size / 2,
        borderLeft: rule,
        borderTop: rule,
      });
      break;
    case "right":
      Object.assign(style, {
        left: -size / 2,
        top: "50%",
        marginTop: -size / 2,
        borderLeft: rule,
        borderBottom: rule,
      });
      break;
    case "left":
      Object.assign(style, {
        right: -size / 2,
        top: "50%",
        marginTop: -size / 2,
        borderRight: rule,
        borderTop: rule,
      });
      break;
  }

  // Radius is read only so the arrow cannot out-round the tip it belongs to.
  style.borderRadius = Math.min(1, theme.radius(undefined, 1));

  return <span aria-hidden="true" style={style} />;
}
