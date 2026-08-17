import { Fragment, type CSSProperties, type ReactNode } from "react";
import {
  FeedbackStage,
  ProgressRing,
  Track,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import { CheckIcon } from "@/components/ui/icons";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import type { ProgressSpec } from "@/features/variants/data/feedback/progressVariants";
import { withAlpha } from "@/lib/color";

/**
 * One progress variant, always at the same 68% of the same import.
 *
 * Holding the figure still is what makes the ten cards comparable: a ring at
 * 68% and a rail at 68% are the same fact drawn two ways, and the choice is
 * about which drawing the product needs — how much space it costs, and whether
 * the exact number has to be readable.
 */

const SAMPLE = FEEDBACK_SAMPLE.progress;

const THICKNESS: Record<NonNullable<ProgressSpec["thickness"]>, number> = {
  hairline: 3,
  slim: 5,
  regular: 8,
  thick: 16,
};

export function ProgressSpecimen({ spec }: { spec: ProgressSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, "surface");
  const { surface } = theme.tokens;
  const track = withAlpha(surface.muted, 0.2);

  // The inline ring is a row, not a stack: label and arc share one line.
  if (spec.kind === "ring" && spec.compact) {
    return (
      <FeedbackStage theme={theme} minHeight="6rem" align="center">
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ProgressRing
            percent={SAMPLE.percent}
            color={paint.accent}
            trackColor={track}
            size={30}
            thickness={4}
          />
          <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <span
              style={{
                ...theme.type("label", 0.9),
                fontWeight: 600,
                color: surface.heading,
              }}
            >
              {SAMPLE.label} · {SAMPLE.valueLabel}
            </span>
            {spec.detail ? (
              <span
                style={{ ...theme.type("small", 0.84), color: surface.muted }}
              >
                {SAMPLE.detail}
              </span>
            ) : null}
          </span>
        </span>
      </FeedbackStage>
    );
  }

  if (spec.kind === "ring") {
    return (
      <FeedbackStage theme={theme} minHeight="6.5rem" align="center">
        <span
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <ProgressRing
            percent={SAMPLE.percent}
            color={paint.accent}
            trackColor={track}
            size={54}
            thickness={5}
          >
            <span
              style={{
                ...theme.type("label", 0.92),
                fontWeight: 700,
                color: surface.heading,
              }}
            >
              {SAMPLE.valueLabel}
            </span>
          </ProgressRing>
          {spec.label ? (
            <span
              style={{ ...theme.type("small", 0.88), color: surface.muted }}
            >
              {SAMPLE.label}
            </span>
          ) : null}
        </span>
      </FeedbackStage>
    );
  }

  return (
    <FeedbackStage theme={theme} minHeight="6rem">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 5,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Caption theme={theme} spec={spec} />
        <Body theme={theme} paint={paint} spec={spec} track={track} />
        {spec.detail && spec.kind !== "meter" ? (
          <span style={{ ...theme.type("small", 0.84), color: surface.muted }}>
            {SAMPLE.detail}
          </span>
        ) : null}
      </div>
    </FeedbackStage>
  );
}

/** The line above the rail: what is being measured, and how far it has got. */
function Caption({
  theme,
  spec,
}: {
  theme: FeedbackTheme;
  spec: ProgressSpec;
}): ReactNode {
  const { surface } = theme.tokens;

  if (!spec.label) return null;

  return (
    <span
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 8,
        minWidth: 0,
      }}
    >
      <span
        style={{
          ...theme.type("label", 0.88),
          fontWeight: 600,
          color: surface.heading,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {spec.kind === "meter" ? SAMPLE.thresholdLabel : SAMPLE.label}
      </span>
      {spec.value === "above" ? (
        <span
          style={{
            ...theme.type("small", 0.86),
            fontWeight: 600,
            color: surface.body,
          }}
        >
          {SAMPLE.valueLabel}
        </span>
      ) : null}
    </span>
  );
}

function Body({
  theme,
  paint,
  spec,
  track,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: ProgressSpec;
  track: string;
}): ReactNode {
  const { surface, roles } = theme.tokens;
  const height = THICKNESS[spec.thickness ?? "regular"];
  const radius = theme.radius(spec.radius, 999);

  const trailing =
    spec.value === "right" ? (
      <span
        style={{
          ...theme.type("small", 0.86),
          fontWeight: 600,
          color: surface.body,
          flexShrink: 0,
        }}
      >
        {SAMPLE.valueLabel}
      </span>
    ) : null;

  if (spec.kind === "segmented") {
    const exact = (SAMPLE.percent / 100) * SAMPLE.segments;

    return (
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ display: "flex", gap: 4, flex: 1, minWidth: 0 }}>
          {Array.from({ length: SAMPLE.segments }, (_, index) => {
            const fill = Math.min(1, Math.max(0, exact - index));

            return (
              <span
                key={index}
                style={{
                  flex: 1,
                  height,
                  minWidth: 0,
                  borderRadius: radius,
                  backgroundColor: track,
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    display: "block",
                    height: "100%",
                    width: `${fill * 100}%`,
                    backgroundColor: paint.accent,
                  }}
                />
              </span>
            );
          })}
        </span>
        {trailing}
      </span>
    );
  }

  if (spec.kind === "steps") {
    return <Milestones theme={theme} paint={paint} track={track} />;
  }

  if (spec.kind === "stacked") {
    return (
      <span style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <span
          style={{
            display: "flex",
            width: "100%",
            height,
            borderRadius: radius,
            overflow: "hidden",
            backgroundColor: track,
          }}
        >
          {SAMPLE.stacked.map((slice) => (
            <span
              key={slice.label}
              style={{
                width: `${slice.percent}%`,
                backgroundColor: statusPaint(theme, slice.tone, "surface")
                  .accent,
              }}
            />
          ))}
        </span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
          {SAMPLE.stacked.map((slice) => (
            <span
              key={slice.label}
              style={{ display: "flex", alignItems: "center", gap: 4 }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 2,
                  backgroundColor: statusPaint(theme, slice.tone, "surface")
                    .accent,
                }}
              />
              <span
                style={{ ...theme.type("small", 0.8), color: surface.muted }}
              >
                {slice.label} {slice.percent}%
              </span>
            </span>
          ))}
        </span>
      </span>
    );
  }

  if (spec.kind === "meter") {
    return (
      <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ position: "relative", flex: 1, minWidth: 0 }}>
            <Track
              percent={SAMPLE.percent}
              color={paint.accent}
              trackColor={track}
              height={height}
              radius={radius}
            />
            {spec.threshold ? (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: -3,
                  bottom: -3,
                  left: `${SAMPLE.threshold}%`,
                  width: 2,
                  borderRadius: 999,
                  backgroundColor: surface.heading,
                }}
              />
            ) : null}
          </span>
          {trailing}
        </span>
        <span style={{ ...theme.type("small", 0.82), color: surface.muted }}>
          {SAMPLE.detail} · limit at {SAMPLE.threshold}%
        </span>
      </span>
    );
  }

  // Linear, in its three dressings: plain, striped or gradient, and the thick
  // rail that carries the figure inside its own fill.
  const fillStyle: CSSProperties = {};

  if (spec.gradient) {
    fillStyle.backgroundImage = `linear-gradient(90deg, ${roles.primary.base}, ${roles.accent.base})`;
  }

  if (spec.striped) {
    fillStyle.backgroundImage = [
      `repeating-linear-gradient(45deg, ${withAlpha(paint.onAccent, 0.22)} 0 4px, transparent 4px 8px)`,
      fillStyle.backgroundImage ??
        `linear-gradient(${paint.accent}, ${paint.accent})`,
    ].join(", ");
  }

  if (spec.value === "inside") {
    return (
      <span
        style={{
          display: "block",
          width: "100%",
          height,
          borderRadius: radius,
          backgroundColor: track,
          overflow: "hidden",
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            height: "100%",
            width: `${SAMPLE.percent}%`,
            padding: "0 6px",
            borderRadius: radius,
            backgroundColor: paint.accent,
            ...fillStyle,
          }}
        >
          <span
            style={{
              ...theme.type("small", 0.8),
              fontWeight: 700,
              color: paint.onAccent,
            }}
          >
            {SAMPLE.valueLabel}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ flex: 1, minWidth: 0 }}>
        <Track
          percent={SAMPLE.percent}
          color={paint.accent}
          trackColor={track}
          height={height}
          radius={radius}
          fillStyle={fillStyle}
        />
      </span>
      {trailing}
    </span>
  );
}

/** Named stages on a rail, with the reached ones ticked. */
function Milestones({
  theme,
  paint,
  track,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  track: string;
}) {
  const { surface } = theme.tokens;
  const done = SAMPLE.stepsDone;

  return (
    <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ display: "flex", alignItems: "center" }}>
        {SAMPLE.steps.map((step, index) => (
          <Fragment key={step}>
            {index > 0 ? (
              <span
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: index <= done ? paint.accent : track,
                }}
              />
            ) : null}
            <span
              style={{
                display: "grid",
                placeItems: "center",
                width: 14,
                height: 14,
                flexShrink: 0,
                borderRadius: 999,
                backgroundColor: index < done ? paint.accent : "transparent",
                border: `2px solid ${index <= done ? paint.accent : track}`,
              }}
            >
              {index < done ? (
                <CheckIcon
                  style={{ width: 8, height: 8, color: paint.onAccent }}
                />
              ) : null}
            </span>
          </Fragment>
        ))}
      </span>
      <span style={{ display: "flex" }}>
        {SAMPLE.steps.map((step, index) => (
          <span
            key={step}
            style={{
              ...theme.type("small", 0.78),
              flex: 1,
              minWidth: 0,
              color: index <= done ? surface.heading : surface.muted,
              textAlign:
                index === 0
                  ? "left"
                  : index === SAMPLE.steps.length - 1
                    ? "right"
                    : "center",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {step}
          </span>
        ))}
      </span>
    </span>
  );
}
