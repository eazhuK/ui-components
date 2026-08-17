import type { CSSProperties, ReactNode } from "react";
import {
  FeedbackStage,
  ProgressRing,
  Track,
  ViewportStage,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import { SpinnerIcon } from "@/components/ui/icons";
import type {
  LoadingSpec,
} from "@/features/variants/data/feedback/loadingVariants";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One loading variant, waiting for the same list of invoices in every card.
 *
 * The animations are Tailwind's own `animate-spin` and `animate-pulse` rather
 * than bespoke keyframes: a preview only has to show which family a variant
 * belongs to, and borrowing the two motions the app already ships keeps this
 * catalogue from introducing CSS of its own.
 */

const SAMPLE = FEEDBACK_SAMPLE.loading;

const SPINNER_SIZE: Record<NonNullable<LoadingSpec["size"]>, number> = {
  sm: 14,
  md: 22,
  lg: 30,
};

export function LoadingSpecimen({ spec }: { spec: LoadingSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, "surface");

  if (spec.context === "inline") {
    return (
      <FeedbackStage theme={theme} align="center" minHeight="6rem">
        <span
          style={{
            ...theme.type("button", 0.9),
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "6px 12px",
            fontWeight: 600,
            borderRadius: theme.radius(spec.radius, 10),
            backgroundColor: paint.accent,
            color: paint.onAccent,
            // The control keeps its own size while it waits, so the row it
            // sits in cannot reflow at the moment it is pressed.
            opacity: 0.85,
          }}
        >
          <SpinnerIcon
            className="animate-spin"
            style={{ width: 13, height: 13, flexShrink: 0 }}
          />
          {SAMPLE.button}
        </span>
      </FeedbackStage>
    );
  }

  if (spec.context === "top") {
    return (
      <FeedbackStage theme={theme} padded={false} minHeight="6rem">
        <AppBarStub theme={theme} />
        <Track
          percent={0}
          indeterminate
          color={paint.accent}
          trackColor={withAlpha(theme.tokens.surface.muted, 0.18)}
          height={3}
          radius={0}
        />
        <PageStub theme={theme} />
      </FeedbackStage>
    );
  }

  if (spec.context === "overlay") {
    return (
      <ViewportStage
        theme={theme}
        scrim="blur"
        page="list"
        height="8.5rem"
        x="center"
        y="center"
      >
        <span
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            padding: "10px 14px",
            borderRadius: theme.radius(undefined, 12),
            backgroundColor: theme.tokens.surface.surface,
            border: `${theme.borderWidth}px solid ${theme.tokens.surface.border}`,
            boxShadow: theme.shadow("raised"),
          }}
        >
          <Indicator theme={theme} paint={paint} spec={spec} />
          {spec.label ? (
            <span
              style={{
                ...theme.type("small", 0.9),
                color: theme.tokens.surface.body,
              }}
            >
              {SAMPLE.label}
            </span>
          ) : null}
        </span>
      </ViewportStage>
    );
  }

  const placeholder =
    spec.kind === "skeleton-text" ||
    spec.kind === "skeleton-card" ||
    spec.kind === "shimmer" ||
    spec.kind === "blocks";

  return (
    <FeedbackStage
      theme={theme}
      align={placeholder ? "stretch" : "center"}
      minHeight="6.5rem"
    >
      <span
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: placeholder ? "stretch" : "center",
          gap: 7,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Indicator theme={theme} paint={paint} spec={spec} />
        {spec.label && !placeholder ? (
          <span
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
            }}
          >
            <span
              style={{
                ...theme.type("small", 0.92),
                color: theme.tokens.surface.body,
              }}
            >
              {spec.kind === "ring" ? SAMPLE.detail : SAMPLE.label}
            </span>
            {spec.hint ? (
              <span
                style={{
                  ...theme.type("small", 0.84),
                  color: theme.tokens.surface.muted,
                }}
              >
                {SAMPLE.hint}
              </span>
            ) : null}
          </span>
        ) : null}
      </span>
    </FeedbackStage>
  );
}

/** The shape that carries the wait, whichever family the variant belongs to. */
function Indicator({
  theme,
  paint,
  spec,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: LoadingSpec;
}): ReactNode {
  const { surface } = theme.tokens;
  const size = SPINNER_SIZE[spec.size ?? "md"];
  const track = withAlpha(surface.muted, 0.2);

  switch (spec.kind) {
    case "spinner":
      return (
        <SpinnerIcon
          className="animate-spin"
          style={{ width: size, height: size, color: paint.accent }}
        />
      );

    case "dots":
      return (
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="animate-pulse"
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                backgroundColor: paint.accent,
                // Staggered so the three read as a sequence rather than as one
                // shape blinking.
                animationDelay: `${index * 160}ms`,
              }}
            />
          ))}
        </span>
      );

    case "bar":
      return (
        <Track
          percent={0}
          indeterminate
          color={paint.accent}
          trackColor={track}
          height={4}
        />
      );

    case "ring":
      return (
        <ProgressRing
          percent={SAMPLE.percent}
          color={paint.accent}
          trackColor={track}
          size={46}
          thickness={4}
        >
          <span
            style={{
              ...theme.type("small", 0.9),
              fontWeight: 700,
              color: surface.heading,
            }}
          >
            {SAMPLE.percent}%
          </span>
        </ProgressRing>
      );

    case "skeleton-text":
      return <SkeletonLines theme={theme} widths={["64%", "100%", "88%"]} />;

    case "skeleton-card":
      return (
        <span
          style={{
            display: "flex",
            gap: 9,
            alignItems: "center",
            padding: 9,
            borderRadius: theme.radius(spec.radius, 12),
            backgroundColor: surface.surface,
            border: `${theme.borderWidth}px solid ${surface.border}`,
          }}
        >
          <span
            className="animate-pulse"
            style={{
              width: 28,
              height: 28,
              flexShrink: 0,
              borderRadius: 999,
              backgroundColor: withAlpha(surface.muted, 0.22),
            }}
          />
          <span style={{ flex: 1, minWidth: 0 }}>
            <SkeletonLines theme={theme} widths={["58%", "90%"]} />
          </span>
        </span>
      );

    case "shimmer":
      return (
        <span
          style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}
        >
          {["70%", "100%", "84%"].map((width) => (
            <span
              key={width}
              className="animate-pulse"
              style={{
                height: 8,
                width,
                borderRadius: 999,
                backgroundImage: `linear-gradient(90deg, ${withAlpha(
                  surface.muted,
                  0.14,
                )}, ${withAlpha(surface.muted, 0.34)}, ${withAlpha(
                  surface.muted,
                  0.14,
                )})`,
              }}
            />
          ))}
        </span>
      );

    case "blocks":
      return (
        <span
          style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}
        >
          {[34, 20].map((height) => (
            <span
              key={height}
              className="animate-pulse"
              style={{
                height,
                borderRadius: theme.radius(spec.radius, 10),
                backgroundColor: withAlpha(surface.muted, 0.18),
              }}
            />
          ))}
        </span>
      );
  }
}

/** Grey bars in the shape of the copy that has not arrived yet. */
function SkeletonLines({
  theme,
  widths,
}: {
  theme: FeedbackTheme;
  widths: string[];
}) {
  const { surface } = theme.tokens;

  return (
    <span
      style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}
    >
      {widths.map((width, index) => (
        <span
          key={width}
          className="animate-pulse"
          style={{
            height: index === 0 ? 9 : 7,
            width,
            borderRadius: 999,
            backgroundColor: withAlpha(surface.muted, index === 0 ? 0.28 : 0.18),
          }}
        />
      ))}
    </span>
  );
}

/** Just enough app bar for a top-pinned rail to be pinned to something. */
function AppBarStub({ theme }: { theme: FeedbackTheme }) {
  const { surface, roles } = theme.tokens;

  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "7px 11px",
        flexShrink: 0,
        backgroundColor: surface.surface,
      }}
    >
      <span
        style={{
          width: 11,
          height: 11,
          borderRadius: 3,
          backgroundColor: withAlpha(roles.primary.base, 0.5),
        }}
      />
      <span
        style={{
          height: 4,
          width: "32%",
          borderRadius: 999,
          backgroundColor: withAlpha(surface.muted, 0.3),
        }}
      />
    </div>
  );
}

function PageStub({ theme }: { theme: FeedbackTheme }) {
  const { surface } = theme.tokens;
  const line = (width: string, strength: number): CSSProperties => ({
    height: 4,
    width,
    borderRadius: 999,
    backgroundColor: withAlpha(surface.muted, strength),
  });

  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 5,
        padding: "11px 11px 8px",
      }}
    >
      <span style={line("48%", 0.28)} />
      <span style={line("84%", 0.16)} />
      <span style={line("70%", 0.16)} />
    </div>
  );
}
