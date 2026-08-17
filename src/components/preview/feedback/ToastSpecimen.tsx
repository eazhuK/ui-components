import type { CSSProperties } from "react";
import {
  ActionButton,
  CloseGlyph,
  IconBadge,
  MessageText,
  StatusGlyph,
  Track,
  ViewportStage,
  panelStyle,
  statusPaint,
  useFeedbackTheme,
  type PlaceAxis,
} from "@/components/preview/feedback/chrome";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import type { ToastSpec } from "@/features/variants/data/feedback/toastVariants";
import type { Anchor } from "@/features/variants/data/feedback/types";
import { withAlpha } from "@/lib/color";

/**
 * One toast variant, always drawn inside a miniature viewport.
 *
 * A toast shown on its own is just a small card; the decision being made here is
 * where it lands and what it covers, so the stage is the point. The viewport is
 * bounded and inert — see `ViewportStage` — so ten toasts in one grid stay ten
 * pictures.
 */

const SAMPLE = FEEDBACK_SAMPLE.toast;

/** Where the toast is parked, resolved to the stage's two placement axes. */
function placement(anchor: Anchor, wide: boolean): { x: PlaceAxis; y: PlaceAxis } {
  switch (anchor) {
    case "top-right":
      return { x: "end", y: "start" };
    case "top-left":
      return { x: "start", y: "start" };
    case "bottom-right":
      return { x: "end", y: "end" };
    case "bottom-left":
      return { x: "start", y: "end" };
    case "top":
      return { x: wide ? "stretch" : "center", y: "start" };
    case "bottom":
      return { x: wide ? "stretch" : "center", y: "end" };
    case "left":
      return { x: "start", y: "center" };
    case "right":
      return { x: "end", y: "center" };
    case "center":
      return { x: "center", y: "center" };
  }
}

export function ToastSpecimen({ spec }: { spec: ToastSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, spec.emphasis);
  const { y, x } = theme.density(spec.density);
  const place = placement(spec.anchor, Boolean(spec.wide));

  const box: CSSProperties = {
    ...panelStyle(theme, paint, {
      radius: spec.radius,
      maxRadius: 12,
      shadow: spec.shadow,
      edge: spec.edge,
      edgeWidth: 4,
    }),
    // The timer rail has to sit flush against the panel's own corners.
    overflow: "hidden",
    maxWidth: "100%",
    minWidth: 0,
  };

  const glyph = spec.badge ? (
    <IconBadge theme={theme} paint={paint} tone={spec.tone} size={22} />
  ) : spec.icon ? (
    <StatusGlyph tone={spec.tone} color={paint.icon} size={15} />
  ) : null;

  const toast = (
    <div style={box}>
      <div
        style={{
          display: "flex",
          alignItems: spec.title ? "flex-start" : "center",
          gap: 8,
          padding: `${y + 1}px ${x}px`,
          minWidth: 0,
        }}
      >
        {glyph}
        <span style={{ flex: 1, minWidth: 0 }}>
          <MessageText
            theme={theme}
            paint={paint}
            title={spec.title ? SAMPLE.title : undefined}
            body={spec.title ? SAMPLE.body : SAMPLE.line}
            bodyScale={0.9}
          />
        </span>
        {spec.action ? (
          <ActionButton
            theme={theme}
            paint={paint}
            label={SAMPLE.action}
            kind={spec.emphasis === "inverted" ? "ghost" : "primary"}
            compact
          />
        ) : null}
        {spec.dismissible ? <CloseGlyph color={paint.muted} size={12} /> : null}
      </div>

      {spec.timer ? (
        <Track
          percent={SAMPLE.timerPercent}
          color={paint.accent}
          trackColor={withAlpha(paint.muted, 0.22)}
          height={3}
          radius={0}
        />
      ) : null}
    </div>
  );

  return (
    <ViewportStage
      theme={theme}
      scrim="none"
      page="list"
      height="9.5rem"
      padding={spec.wide ? 6 : 9}
      x={place.x}
      y={place.y}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: spec.wide ? "100%" : "min(86%, 15rem)",
          minWidth: 0,
        }}
      >
        {spec.stacked ? <StackBehind theme={theme} paint={paint} /> : null}
        <div style={{ width: "100%", minWidth: 0 }}>{toast}</div>
      </div>
    </ViewportStage>
  );
}

/**
 * The older toasts still on screen behind the newest one. Drawn as narrowing
 * slivers rather than as full messages: what is being judged is that a queue
 * stacks at all, not what the second message says.
 */
function StackBehind({
  theme,
  paint,
}: {
  theme: ReturnType<typeof useFeedbackTheme>;
  paint: ReturnType<typeof statusPaint>;
}) {
  return (
    <>
      {SAMPLE.stack.map((label, index) => (
        <div
          key={label}
          aria-hidden="true"
          style={{
            width: `${82 + index * 8}%`,
            height: 13,
            marginBottom: -7,
            borderRadius: theme.radius(undefined, 10),
            backgroundColor: paint.background,
            border:
              paint.borderWidth > 0
                ? `${paint.borderWidth}px solid ${paint.border}`
                : undefined,
            boxShadow: theme.shadow("soft"),
            opacity: 0.55 + index * 0.2,
          }}
        />
      ))}
    </>
  );
}
