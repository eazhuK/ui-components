import type { CSSProperties } from "react";
import { fieldFill } from "@/components/preview/formControlTheme";
import {
  AvatarBubble,
  BadgeChip,
  CLAMP,
  DataStage,
  dataSurface,
  panelStyle,
  rule,
  statusTokens,
  useDataTheme,
  type DataSurface,
  type DataTheme,
} from "@/components/preview/dataDisplay/chrome";
import { ImageIcon } from "@/components/ui/icons";
import type { CardSpec } from "@/features/variants/data/dataDisplay/cardVariants";
import { DATA_SAMPLE } from "@/features/variants/data/dataDisplay/sampleContent";
import { mixHex, readableTextOn, withAlpha } from "@/lib/color";

/**
 * One card variant, always holding the same invoice.
 *
 * A card style is only judged by what it does to real content, so every variant
 * carries the same title, the same figure and the same status — the difference the
 * reviewer sees is entirely the framing, never a different amount of text.
 */

const SAMPLE = DATA_SAMPLE.card;

export function CardSpecimen({ spec }: { spec: CardSpec }) {
  const theme = useDataTheme();
  const ns = dataSurface(theme, "surface");
  const overlay = spec.media === "overlay";
  const horizontal = spec.media === "side";
  const { y, x } = theme.density(spec.density);
  const pad = {
    y: Math.max(6, y),
    x: Math.max(8, x),
  };

  const frame: CSSProperties = {
    ...cardFrameStyle(theme, ns, spec),
    display: "flex",
    flexDirection: horizontal ? "row" : "column",
    alignItems: horizontal ? "center" : "stretch",
    gap: horizontal ? 8 : 0,
    width: "100%",
    minWidth: 0,
    position: "relative",
  };

  if (overlay) {
    // The content sits *on* the artwork rather than after it, so the band fills
    // the frame and the text is stacked over it behind a scrim.
    return (
      <DataStage theme={theme} minHeight="7.5rem">
        <div style={{ ...frame, height: 86, justifyContent: "flex-end" }}>
          <span style={{ position: "absolute", inset: 0 }}>
            <MediaBand theme={theme} height="100%" />
          </span>
          <Scrim theme={theme} />
          <div
            style={{
              position: "relative",
              padding: `${pad.y}px ${pad.x}px`,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              minWidth: 0,
            }}
          >
            <OverlayContent theme={theme} spec={spec} />
          </div>
        </div>
      </DataStage>
    );
  }

  return (
    <DataStage theme={theme} minHeight="7.5rem">
      <div style={frame}>
        {spec.media === "top" ? <MediaBand theme={theme} height={34} /> : null}
        {horizontal ? (
          <MediaThumb theme={theme} spec={spec} />
        ) : null}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            flex: 1,
            paddingRight: horizontal ? pad.x : undefined,
            paddingTop: horizontal ? pad.y : undefined,
            paddingBottom: horizontal ? pad.y : undefined,
          }}
        >
          {spec.header === "tinted" ? (
            <div
              style={{
                padding: `${Math.max(5, pad.y - 2)}px ${pad.x}px`,
                backgroundColor: fieldFill(theme.tokens, 0.45),
                borderBottom: rule(theme, ns.border),
              }}
            >
              <TitleBlock theme={theme} ns={ns} spec={spec} />
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              minWidth: 0,
              padding: horizontal
                ? 0
                : spec.header === "tinted"
                  ? `${pad.y}px ${pad.x}px`
                  : `${pad.y}px ${pad.x}px`,
              paddingBottom:
                spec.footer === "actions" ? Math.max(6, pad.y - 2) : undefined,
            }}
          >
            {spec.header === "tinted" ? null : (
              <TitleBlock theme={theme} ns={ns} spec={spec} />
            )}

            {spec.body ? (
              <p
                style={{
                  ...theme.type("small", 0.92),
                  color: ns.muted,
                  margin: 0,
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: 2,
                  overflow: "hidden",
                }}
              >
                {SAMPLE.body}
              </p>
            ) : null}

            {spec.amount ? (
              <span
                style={{
                  ...theme.type("subheading", 0.86),
                  color: ns.heading,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {SAMPLE.amount}
              </span>
            ) : null}

            {spec.owner ? <OwnerRow theme={theme} ns={ns} /> : null}
          </div>

          {spec.footer === "meta" ? (
            <div style={{ padding: `0 ${pad.x}px ${pad.y}px` }}>
              <span
                style={{ ...theme.type("small", 0.85), color: ns.muted, ...CLAMP }}
              >
                {SAMPLE.meta}
              </span>
            </div>
          ) : null}

          {spec.footer === "actions" ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: `${Math.max(5, pad.y - 2)}px ${pad.x}px`,
                borderTop: rule(theme, ns.border),
              }}
            >
              <ActionPill theme={theme} label={SAMPLE.primaryAction} primary />
              <span
                style={{
                  ...theme.type("small", 0.88),
                  fontWeight: 600,
                  color: ns.body,
                  ...CLAMP,
                }}
              >
                {SAMPLE.secondaryAction}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </DataStage>
  );
}

/** Frame, fill, corners, depth and the optional status edge. */
function cardFrameStyle(
  theme: DataTheme,
  ns: DataSurface,
  spec: CardSpec,
): CSSProperties {
  const { roles } = theme.tokens;
  const tone = statusTokens(theme, SAMPLE.statusTone);

  const style: CSSProperties = {
    ...panelStyle(theme, {
      radius: spec.radius,
      bordered: spec.frame === "outline" || spec.frame === "dashed",
      shadow: spec.frame === "elevated" ? (spec.shadow ?? "raised") : spec.shadow,
    }),
  };

  if (spec.frame === "filled") {
    style.backgroundColor = roles.primary.soft;
  }

  if (spec.frame === "ghost") {
    style.backgroundColor = "transparent";
  }

  if (spec.frame === "dashed") {
    style.border = `${theme.borderWidth}px dashed ${ns.border}`;
    style.backgroundColor = "transparent";
  }

  if (spec.accentEdge) {
    style.borderLeft = `3px solid ${tone.base}`;
  }

  // An interactive card has to look like a control even when nothing is hovering
  // it, so the resting state carries the accent rule the lift will amplify.
  if (spec.interactive) {
    style.borderTop = `${theme.borderWidth}px solid ${ns.border}`;
    style.outline = `${theme.borderWidth}px solid ${withAlpha(roles.primary.base, 0.35)}`;
    style.outlineOffset = -theme.borderWidth;
  }

  return style;
}

function TitleBlock({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: CardSpec;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 6,
        minWidth: 0,
      }}
    >
      <span style={{ minWidth: 0 }}>
        {spec.eyebrow ? (
          <span
            style={{
              ...theme.type("label", 1),
              color: ns.muted,
              display: "block",
            }}
          >
            {SAMPLE.eyebrow}
          </span>
        ) : null}
        <span
          style={{
            ...theme.type("button", 1),
            fontWeight: 700,
            color: ns.heading,
            display: "block",
            ...CLAMP,
          }}
        >
          {SAMPLE.title}
        </span>
        <span
          style={{
            ...theme.type("small", 0.88),
            color: ns.muted,
            display: "block",
            ...CLAMP,
          }}
        >
          {SAMPLE.subtitle}
        </span>
      </span>

      {spec.badge ? (
        <BadgeChip
          theme={theme}
          label={SAMPLE.status}
          tone={SAMPLE.statusTone}
          spec={{ fill: "soft", shape: "pill", size: "micro" }}
          onSurface={ns.background}
        />
      ) : null}
    </div>
  );
}

/** The title block as it reads on top of artwork, where everything is reversed. */
function OverlayContent({
  theme,
  spec,
}: {
  theme: DataTheme;
  spec: CardSpec;
}) {
  const ink = readableTextOn(theme.tokens.roles.secondary.base);

  return (
    <>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 6,
        }}
      >
        {spec.eyebrow ? (
          <span style={{ ...theme.type("label", 1), color: withAlpha(ink, 0.8) }}>
            {SAMPLE.eyebrow}
          </span>
        ) : null}
        {spec.badge ? (
          <BadgeChip
            theme={theme}
            label={SAMPLE.status}
            tone={SAMPLE.statusTone}
            spec={{ fill: "solid", shape: "pill", size: "micro" }}
          />
        ) : null}
      </span>
      <span
        style={{
          ...theme.type("button", 1.05),
          fontWeight: 700,
          color: ink,
          ...CLAMP,
        }}
      >
        {SAMPLE.title}
      </span>
      <span
        style={{
          ...theme.type("small", 0.9),
          color: withAlpha(ink, 0.82),
          ...CLAMP,
        }}
      >
        {SAMPLE.subtitle}
      </span>
    </>
  );
}

function OwnerRow({ theme, ns }: { theme: DataTheme; ns: DataSurface }) {
  return (
    <span
      style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}
    >
      <AvatarBubble
        theme={theme}
        person={{ ...SAMPLE.owner, online: true }}
        size={18}
        onSurface={ns.background}
      />
      <span
        style={{ ...theme.type("small", 0.86), color: ns.muted, ...CLAMP }}
      >
        {SAMPLE.owner.name}
      </span>
    </span>
  );
}

function ActionPill({
  theme,
  label,
  primary = false,
}: {
  theme: DataTheme;
  label: string;
  primary?: boolean;
}) {
  const { roles, surface } = theme.tokens;

  return (
    <span
      style={{
        ...theme.type("small", 0.88),
        fontWeight: 600,
        padding: "3px 8px",
        borderRadius: theme.radius(undefined, 8),
        backgroundColor: primary ? roles.primary.base : "transparent",
        color: primary ? roles.primary.on : surface.body,
        flexShrink: 0,
      }}
    >
      {label}
    </span>
  );
}

/**
 * Stands in for the card's artwork. There are no image assets in this app, so the
 * band is a palette-derived gradient with an image glyph — enough to judge the
 * crop, the corners and the way the frame meets the media.
 */
function MediaBand({
  theme,
  height,
}: {
  theme: DataTheme;
  height: number | string;
}) {
  const { roles } = theme.tokens;

  return (
    <div
      aria-hidden="true"
      style={{
        height,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        background: `linear-gradient(135deg, ${roles.primary.base}, ${mixHex(roles.accent.base, roles.secondary.base, 0.4)})`,
      }}
    >
      <ImageIcon
        style={{
          width: 14,
          height: 14,
          color: withAlpha(readableTextOn(roles.primary.base), 0.7),
        }}
      />
    </div>
  );
}

function MediaThumb({ theme, spec }: { theme: DataTheme; spec: CardSpec }) {
  const { roles } = theme.tokens;

  return (
    <div
      aria-hidden="true"
      style={{
        width: 40,
        height: 40,
        margin: 8,
        marginRight: 0,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        borderRadius: theme.radius(spec.radius, 8),
        background: `linear-gradient(135deg, ${roles.primary.soft}, ${roles.accent.soft})`,
      }}
    >
      <ImageIcon
        style={{ width: 14, height: 14, color: roles.primary.onSoft }}
      />
    </div>
  );
}

/** The gradient that keeps overlaid text legible over unknown artwork. */
function Scrim({ theme }: { theme: DataTheme }) {
  const dark = theme.tokens.roles.secondary.base;

  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(to top, ${withAlpha(dark, 0.85)}, ${withAlpha(dark, 0.1)})`,
      }}
    />
  );
}
