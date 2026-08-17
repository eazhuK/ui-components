import type { CSSProperties, ReactNode } from "react";
import {
  ActionButton,
  CloseGlyph,
  IconBadge,
  ViewportStage,
  dividerStyle,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type PlaceAxis,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import type { ModalSpec } from "@/features/variants/data/feedback/modalVariants";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One modal variant, drawn inside a miniature viewport rather than as a real
 * overlay.
 *
 * This is the constraint that shapes the whole file. A modal preview built the
 * way a modal is really built — a portal, `position: fixed`, a page-sized
 * scrim, a focus trap — would seize the configurator the moment a card
 * rendered, and ten of them would fight each other. So every panel here is an
 * absolutely-positioned box inside a clipped, pointer-inert stage: it looks
 * exactly like the decision being made, and it cannot leave its card.
 */

const SAMPLE = FEEDBACK_SAMPLE.modal;

/** Panel width as a share of the viewport, before the full-bleed override. */
const SIZE_WIDTH: Record<ModalSpec["size"], string> = {
  sm: "72%",
  md: "86%",
  lg: "96%",
};

function placement(spec: ModalSpec): { x: PlaceAxis; y: PlaceAxis } {
  if (spec.anchor === "bottom") return { x: "stretch", y: "end" };
  if (spec.anchor === "top") return { x: "center", y: "start" };

  return { x: "center", y: "center" };
}

export function ModalSpecimen({ spec }: { spec: ModalSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, "surface");
  const { surface } = theme.tokens;
  const place = placement(spec);
  const sheet = spec.anchor === "bottom";

  const title = spec.destructive ? SAMPLE.destructiveTitle : SAMPLE.title;
  const body = spec.destructive ? SAMPLE.destructiveBody : SAMPLE.body;
  const radius = theme.radius(spec.radius, 14);

  const panel: CSSProperties = {
    width: spec.fullBleed ? "100%" : SIZE_WIDTH[spec.size],
    maxWidth: "100%",
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    backgroundColor: surface.surface,
    borderRadius: sheet ? `${radius}px ${radius}px 0 0` : radius,
    border: spec.borderless
      ? undefined
      : `${theme.borderWidth}px solid ${surface.border}`,
    boxShadow: theme.shadow(spec.shadow ?? "raised"),
    overflow: "hidden",
  };

  // The title only moves into the body when no header row is carrying it.
  const titleInBody = spec.header !== "plain" && spec.header !== "tinted";

  return (
    <ViewportStage
      theme={theme}
      scrim={spec.scrim}
      height="10.5rem"
      padding={sheet ? 0 : 10}
      x={place.x}
      y={place.y}
    >
      <div style={panel}>
        {spec.grabber ? <Grabber theme={theme} /> : null}
        <Header theme={theme} paint={paint} spec={spec} title={title} />

        <Body
          theme={theme}
          paint={paint}
          spec={spec}
          title={titleInBody ? title : undefined}
          body={body}
        />

        <Footer theme={theme} paint={paint} spec={spec} />
      </div>
    </ViewportStage>
  );
}

/** The handle a sheet is dragged by. Purely a signal that it can be dragged. */
function Grabber({ theme }: { theme: FeedbackTheme }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 28,
        height: 3,
        borderRadius: 999,
        margin: "6px auto 0",
        flexShrink: 0,
        backgroundColor: withAlpha(theme.tokens.surface.muted, 0.4),
      }}
    />
  );
}

function Header({
  theme,
  paint,
  spec,
  title,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: ModalSpec;
  title: string;
}): ReactNode {
  const { surface, roles } = theme.tokens;

  if (spec.header === "none") return null;

  if (spec.header === "media") {
    return (
      <span
        aria-hidden="true"
        style={{
          height: 30,
          flexShrink: 0,
          background: `linear-gradient(120deg, ${roles.primary.base}, ${roles.accent.base})`,
        }}
      />
    );
  }

  if (spec.header === "icon") {
    return (
      <span
        style={{
          display: "flex",
          justifyContent: spec.centered ? "center" : "flex-start",
          padding: "11px 12px 0",
        }}
      >
        <IconBadge theme={theme} paint={paint} tone={spec.tone} size={28} />
      </span>
    );
  }

  const tinted = spec.header === "tinted";
  const heading = tinted ? paint.onBadge : surface.heading;
  const muted = tinted ? withAlpha(paint.onBadge, 0.72) : surface.muted;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 8,
        padding: "8px 11px",
        flexShrink: 0,
        backgroundColor: tinted ? paint.badge : undefined,
        borderBottom:
          spec.dividers && !tinted ? dividerStyle(theme, paint) : undefined,
      }}
    >
      <span style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
        <span
          style={{
            ...theme.type("label", 0.98),
            fontWeight: 650,
            color: heading,
          }}
        >
          {title}
        </span>
        <span style={{ ...theme.type("small", 0.86), color: muted }}>
          {SAMPLE.subtitle}
        </span>
      </span>
      {spec.close ? (
        <span style={{ marginLeft: "auto", display: "flex", paddingTop: 2 }}>
          <CloseGlyph color={muted} />
        </span>
      ) : null}
    </div>
  );
}

function Body({
  theme,
  paint,
  spec,
  title,
  body,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: ModalSpec;
  /** Present only when no header row is carrying the title. */
  title?: string;
  body: string;
}) {
  const { surface } = theme.tokens;

  const copy = (
    <span
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        minWidth: 0,
        flex: 1,
        textAlign: spec.centered ? "center" : "left",
        alignItems: spec.centered ? "center" : "flex-start",
      }}
    >
      {title ? (
        <span
          style={{
            ...theme.type("label", 0.98),
            fontWeight: 650,
            color: surface.heading,
          }}
        >
          {title}
        </span>
      ) : null}
      <span style={{ ...theme.type("small", 0.9), color: surface.body }}>
        {body}
      </span>
    </span>
  );

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        padding: "9px 11px 10px",
        minWidth: 0,
        alignItems: "flex-start",
      }}
    >
      {copy}
      {spec.sideRail ? <SummaryRail theme={theme} paint={paint} /> : null}
    </div>
  );
}

/** The figures being confirmed, kept visible beside the question. */
function SummaryRail({
  theme,
  paint,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
}) {
  const { surface } = theme.tokens;

  return (
    <div
      style={{
        width: "38%",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        gap: 3,
        padding: "6px 8px",
        borderRadius: theme.radius("subtle", 8),
        backgroundColor: withAlpha(surface.border, 0.45),
        border: `${theme.borderWidth}px solid ${paint.border}`,
      }}
    >
      {SAMPLE.summary.map((row) => (
        <span
          key={row.label}
          style={{ display: "flex", justifyContent: "space-between", gap: 6 }}
        >
          <span style={{ ...theme.type("small", 0.82), color: surface.muted }}>
            {row.label}
          </span>
          <span
            style={{
              ...theme.type("small", 0.82),
              fontWeight: 600,
              color: surface.heading,
            }}
          >
            {row.value}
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
  spec: ModalSpec;
}): ReactNode {
  if (spec.footer === "none") return null;

  const confirm = spec.destructive ? SAMPLE.destructiveConfirm : SAMPLE.confirm;
  const rule = spec.dividers ? dividerStyle(theme, paint) : undefined;

  const base: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: "8px 11px",
    flexShrink: 0,
    borderTop: rule,
  };

  if (spec.footer === "full") {
    return (
      <div style={base}>
        <ActionButton theme={theme} paint={paint} label={confirm} block />
      </div>
    );
  }

  if (spec.footer === "stacked") {
    return (
      <div style={{ ...base, flexDirection: "column", gap: 6 }}>
        <ActionButton theme={theme} paint={paint} label={confirm} block compact />
        <ActionButton
          theme={theme}
          paint={paint}
          label={SAMPLE.cancel}
          kind="secondary"
          block
          compact
        />
      </div>
    );
  }

  return (
    <div style={base}>
      {spec.footer === "split" ? (
        <ActionButton
          theme={theme}
          paint={paint}
          label={SAMPLE.tertiary}
          kind="ghost"
          compact
        />
      ) : null}
      <span style={{ marginLeft: "auto", display: "flex", gap: 7 }}>
        <ActionButton
          theme={theme}
          paint={paint}
          label={SAMPLE.cancel}
          kind="secondary"
          compact
        />
        <ActionButton theme={theme} paint={paint} label={confirm} compact />
      </span>
    </div>
  );
}
