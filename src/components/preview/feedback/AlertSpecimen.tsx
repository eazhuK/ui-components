import type { ReactNode } from "react";
import {
  ActionButton,
  CloseGlyph,
  FeedbackStage,
  IconBadge,
  MessageText,
  StatusGlyph,
  panelStyle,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import type { AlertSpec } from "@/features/variants/data/feedback/alertVariants";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One alert variant, always drawn at the width it would really have. An alert
 * is judged on how much of a page it claims and how loudly it claims it, so
 * every entry fills the stage rather than hugging its own text.
 */

const SAMPLE = FEEDBACK_SAMPLE.alert;

export function AlertSpecimen({ spec }: { spec: AlertSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, spec.emphasis);
  const { y, x } = theme.density(spec.density);

  const box = panelStyle(theme, paint, {
    radius: spec.fullBleed ? "square" : spec.radius,
    maxRadius: 12,
    shadow: spec.shadow,
    edge: spec.edge,
    edgeWidth: spec.edge === "top" ? 3 : 4,
  });

  const glyph = spec.icon ? (
    spec.badge ? (
      <IconBadge theme={theme} paint={paint} tone={spec.tone} size={26} />
    ) : (
      <StatusGlyph tone={spec.tone} color={paint.icon} size={16} />
    )
  ) : null;

  const text = (
    <MessageText
      theme={theme}
      paint={paint}
      title={spec.title ? SAMPLE.title : undefined}
      body={spec.title ? SAMPLE.body : SAMPLE.short}
      align={spec.layout === "stacked" ? "center" : "start"}
    />
  );

  const actions = <Actions theme={theme} paint={paint} kind={spec.actions} />;
  const dismiss = spec.dismissible ? (
    <span style={{ display: "flex", paddingTop: 1 }}>
      <CloseGlyph color={paint.muted} />
    </span>
  ) : null;

  if (spec.layout === "bar") {
    return (
      <FeedbackStage theme={theme} padded={false} minHeight="6rem">
        <div
          style={{
            ...box,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: `${y}px ${x}px`,
            // A page-wide banner has no corners of its own: it is the top edge
            // of the app, not a card sitting on it.
            borderRadius: 0,
            borderLeft: "none",
            borderRight: "none",
            borderTop: "none",
          }}
        >
          {glyph}
          <span
            style={{
              ...theme.type("small", 0.92),
              color: paint.body,
              flex: 1,
              minWidth: 0,
            }}
          >
            {SAMPLE.short}
          </span>
          {actions}
          {dismiss}
        </div>
        <PageStub theme={theme} />
      </FeedbackStage>
    );
  }

  if (spec.layout === "stacked") {
    return (
      <FeedbackStage theme={theme} minHeight="6.5rem">
        <div
          style={{
            ...box,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            padding: `${y + 4}px ${x + 2}px`,
          }}
        >
          {glyph}
          {text}
          {spec.actions && spec.actions !== "none" ? (
            <span style={{ display: "flex", gap: 8 }}>{actions}</span>
          ) : null}
        </div>
      </FeedbackStage>
    );
  }

  if (spec.layout === "panel") {
    return (
      <FeedbackStage theme={theme} minHeight="6.5rem">
        <div style={{ ...box, padding: `${y + 2}px ${x + 1}px` }}>
          <div style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
            {glyph}
            <span style={{ flex: 1, minWidth: 0 }}>{text}</span>
            {dismiss}
          </div>
          {spec.actions && spec.actions !== "none" ? (
            <div
              style={{
                display: "flex",
                gap: 8,
                marginTop: 10,
                paddingLeft: glyph ? 35 : 0,
              }}
            >
              {actions}
            </div>
          ) : null}
        </div>
      </FeedbackStage>
    );
  }

  return (
    <FeedbackStage theme={theme} minHeight="6rem">
      <div
        style={{
          ...box,
          display: "flex",
          alignItems: spec.title ? "flex-start" : "center",
          gap: 9,
          padding: `${y + 2}px ${x + 1}px`,
        }}
      >
        {glyph}
        <span style={{ flex: 1, minWidth: 0 }}>{text}</span>
        {spec.actions && spec.actions !== "none" ? (
          <span
            style={{ display: "flex", gap: 6, alignItems: "center" }}
          >
            {actions}
          </span>
        ) : null}
        {dismiss}
      </div>
    </FeedbackStage>
  );
}

/** The alert's actions, as text links or as a proper pair of buttons. */
function Actions({
  theme,
  paint,
  kind = "none",
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  kind?: AlertSpec["actions"];
}): ReactNode {
  if (!kind || kind === "none") return null;

  if (kind === "links") {
    return (
      <ActionButton
        theme={theme}
        paint={paint}
        label={SAMPLE.primary}
        kind="ghost"
        compact
      />
    );
  }

  return (
    <>
      <ActionButton theme={theme} paint={paint} label={SAMPLE.primary} compact />
      <ActionButton
        theme={theme}
        paint={paint}
        label={SAMPLE.secondary}
        kind="secondary"
        compact
      />
    </>
  );
}

/** A hint of the page a full-bleed banner is pinned above. */
function PageStub({ theme }: { theme: FeedbackTheme }) {
  const { surface } = theme.tokens;

  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 5,
        padding: "10px 12px 8px",
      }}
    >
      {["52%", "80%", "66%"].map((width, index) => (
        <span
          key={width}
          style={{
            height: 4,
            width,
            borderRadius: 999,
            backgroundColor: withAlpha(surface.muted, index === 0 ? 0.3 : 0.16),
          }}
        />
      ))}
    </div>
  );
}
