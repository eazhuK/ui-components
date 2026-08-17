import type { CSSProperties, ReactNode } from "react";
import {
  ActionButton,
  CloseGlyph,
  MiniPage,
  ViewportStage,
  dividerStyle,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type PlaceAxis,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import { NavGlyph } from "@/components/preview/navigation/chrome";
import type {
  DrawerSide,
  DrawerSize,
  DrawerSpec,
} from "@/features/variants/data/feedback/drawerVariants";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One drawer variant, drawn inside the same bounded miniature viewport the
 * modals use.
 *
 * The reasoning is identical: a drawer preview with real overlay mechanics
 * would slide over the configurator instead of over its own card. Everything
 * here is an absolutely-positioned panel inside a clipped, inert stage — which
 * also happens to be the only honest way to show a drawer, since the decision
 * is entirely about how much of the page it takes and what happens to the rest.
 */

const SAMPLE = FEEDBACK_SAMPLE.drawer;

/** How much of the viewport the panel claims along its own axis. */
const SIZE: Record<DrawerSize, { across: string; down: string }> = {
  narrow: { across: "48%", down: "42%" },
  medium: { across: "60%", down: "56%" },
  wide: { across: "74%", down: "70%" },
};

function placement(side: DrawerSide): { x: PlaceAxis; y: PlaceAxis } {
  switch (side) {
    case "right":
      return { x: "end", y: "stretch" };
    case "left":
      return { x: "start", y: "stretch" };
    case "top":
      return { x: "stretch", y: "start" };
    case "bottom":
      return { x: "stretch", y: "end" };
  }
}

/**
 * A flush panel only rounds the corners that are not against an edge; an inset
 * one is clear of every edge, so it rounds all four.
 */
function panelRadius(radius: number, side: DrawerSide, inset: boolean): string {
  if (inset) return `${radius}px`;

  switch (side) {
    case "right":
      return `${radius}px 0 0 ${radius}px`;
    case "left":
      return `0 ${radius}px ${radius}px 0`;
    case "top":
      return `0 0 ${radius}px ${radius}px`;
    case "bottom":
      return `${radius}px ${radius}px 0 0`;
  }
}

export function DrawerSpecimen({ spec }: { spec: DrawerSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, spec.emphasis ?? "surface");
  const place = placement(spec.side);
  const vertical = spec.side === "top" || spec.side === "bottom";
  const inset = Boolean(spec.inset);
  const radius = theme.radius(spec.radius, 14);

  const panel: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    minHeight: 0,
    overflow: "hidden",
    backgroundColor: paint.background,
    borderRadius: panelRadius(radius, spec.side, inset),
    boxShadow: spec.shadow ? theme.shadow(spec.shadow) : undefined,
    ...(vertical
      ? { height: SIZE[spec.size].down, width: "100%" }
      : { width: spec.push ? "58%" : SIZE[spec.size].across, height: "100%" }),
    ...(spec.push ? { flexShrink: 0 } : null),
    // A flush panel is separated from the page by the one rule on its leading
    // edge; an inset one is a card, so it is outlined all the way round.
    ...panelEdge(theme, paint, spec, inset),
  };

  const content = (
    <div style={panel}>
      {spec.grabber ? <Grabber paint={paint} /> : null}
      <Header theme={theme} paint={paint} spec={spec} />
      <div
        style={{
          flex: 1,
          minHeight: 0,
          minWidth: 0,
          overflow: "hidden",
          padding: spec.content === "nav" ? "6px 6px" : "9px 10px",
        }}
      >
        <Content theme={theme} paint={paint} spec={spec} />
      </div>
      <Footer theme={theme} paint={paint} spec={spec} />
    </div>
  );

  // The push variant is the one case with no overlay at all: the page is
  // narrowed and stays lit, so the two sit side by side in one row.
  if (spec.push) {
    return (
      <ViewportStage
        theme={theme}
        scrim="none"
        page="none"
        height="10.5rem"
        padding={0}
        x="stretch"
        y="stretch"
      >
        <div style={{ display: "flex", height: "100%", minWidth: 0 }}>
          <div
            style={{
              position: "relative",
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            <MiniPage theme={theme} kind="list" />
          </div>
          {content}
        </div>
      </ViewportStage>
    );
  }

  return (
    <ViewportStage
      theme={theme}
      scrim={spec.scrim}
      page="list"
      height="10.5rem"
      padding={inset ? 8 : 0}
      x={place.x}
      y={place.y}
    >
      {content}
    </ViewportStage>
  );
}

/** The rule that separates the panel from the page behind it. */
function panelEdge(
  theme: FeedbackTheme,
  paint: StatusPaint,
  spec: DrawerSpec,
  inset: boolean,
): CSSProperties {
  const rule = `${theme.borderWidth}px solid ${
    paint.onDark ? paint.border : theme.tokens.surface.border
  }`;

  if (inset) return { border: rule };

  switch (spec.side) {
    case "right":
      return { borderLeft: rule };
    case "left":
      return { borderRight: rule };
    case "top":
      return { borderBottom: rule };
    case "bottom":
      return { borderTop: rule };
  }
}

function Grabber({ paint }: { paint: StatusPaint }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 28,
        height: 3,
        borderRadius: 999,
        margin: "6px auto 0",
        flexShrink: 0,
        backgroundColor: withAlpha(paint.muted, 0.5),
      }}
    />
  );
}

function Header({
  theme,
  paint,
  spec,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: DrawerSpec;
}): ReactNode {
  const header = spec.header ?? "plain";

  if (header === "none") return null;

  const tinted = header === "tinted";
  const heading = tinted ? paint.onBadge : paint.heading;
  const muted = tinted ? withAlpha(paint.onBadge, 0.72) : paint.muted;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 10px",
        flexShrink: 0,
        backgroundColor: tinted ? paint.badge : undefined,
        borderBottom:
          spec.dividers && !tinted ? dividerStyle(theme, paint) : undefined,
      }}
    >
      <span style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
        <span
          style={{
            ...theme.type("label", 0.94),
            fontWeight: 650,
            color: heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {SAMPLE.title}
        </span>
        {header === "titled" || tinted ? (
          <span style={{ ...theme.type("small", 0.84), color: muted }}>
            {SAMPLE.subtitle}
          </span>
        ) : null}
      </span>
      {spec.close ? (
        <span style={{ marginLeft: "auto", display: "flex" }}>
          <CloseGlyph color={muted} />
        </span>
      ) : null}
    </div>
  );
}

function Content({
  theme,
  paint,
  spec,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: DrawerSpec;
}) {
  if (spec.content === "nav") {
    return (
      <ul
        role="group"
        aria-label="Sections"
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {SAMPLE.nav.map((item, index) => {
          const active = index === SAMPLE.navActiveIndex;

          return (
            <li key={item.label}>
              <span
                aria-current={active ? "page" : undefined}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "5px 7px",
                  borderRadius: theme.radius(undefined, 8),
                  backgroundColor: active ? paint.badge : "transparent",
                  color: active ? paint.onBadge : paint.body,
                }}
              >
                <NavGlyph
                  icon={item.icon}
                  color={active ? paint.onBadge : paint.muted}
                  size={13}
                />
                <span
                  style={{
                    ...theme.type("button", 0.84),
                    fontWeight: active ? 650 : 500,
                    color: "inherit",
                  }}
                >
                  {item.label}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    );
  }

  if (spec.content === "form") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        {SAMPLE.fields.slice(0, 2).map((field) => (
          <span
            key={field.label}
            style={{ display: "flex", flexDirection: "column", gap: 3 }}
          >
            <span style={{ ...theme.type("small", 0.82), color: paint.muted }}>
              {field.label}
            </span>
            <span
              style={{
                ...theme.type("small", 0.88),
                color: paint.heading,
                padding: "4px 7px",
                borderRadius: theme.radius(undefined, 8),
                backgroundColor: withAlpha(paint.muted, 0.12),
                border: `${theme.borderWidth}px solid ${
                  paint.onDark ? paint.border : theme.tokens.surface.border
                }`,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {field.value}
            </span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <span style={{ ...theme.type("small", 0.88), color: paint.body }}>
        {SAMPLE.body}
      </span>
      {SAMPLE.fields.map((field) => (
        <span
          key={field.label}
          style={{ display: "flex", justifyContent: "space-between", gap: 8 }}
        >
          <span style={{ ...theme.type("small", 0.82), color: paint.muted }}>
            {field.label}
          </span>
          <span
            style={{
              ...theme.type("small", 0.82),
              fontWeight: 600,
              color: paint.heading,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {field.value}
          </span>
        </span>
      ))}
    </div>
  );
}

function Footer({
  theme,
  paint,
  spec,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: DrawerSpec;
}): ReactNode {
  const footer = spec.footer ?? "none";

  if (footer === "none") return null;

  const base: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: "8px 10px",
    flexShrink: 0,
    borderTop: spec.dividers ? dividerStyle(theme, paint) : undefined,
  };

  if (footer === "full") {
    return (
      <div style={base}>
        <ActionButton theme={theme} paint={paint} label={SAMPLE.save} block />
      </div>
    );
  }

  return (
    <div style={base}>
      {footer === "split" ? (
        <ActionButton
          theme={theme}
          paint={paint}
          label={SAMPLE.cancel}
          kind="ghost"
          compact
        />
      ) : null}
      <span style={{ marginLeft: "auto", display: "flex", gap: 7 }}>
        {footer === "right" ? (
          <ActionButton
            theme={theme}
            paint={paint}
            label={SAMPLE.cancel}
            kind="secondary"
            compact
          />
        ) : null}
        <ActionButton theme={theme} paint={paint} label={SAMPLE.save} compact />
      </span>
    </div>
  );
}
