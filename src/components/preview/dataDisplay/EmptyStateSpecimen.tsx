import type { CSSProperties } from "react";
import { fieldFill } from "@/components/preview/formControlTheme";
import {
  CLAMP,
  DataStage,
  Glyph,
  dataSurface,
  panelStyle,
  rule,
  statusTokens,
  useDataTheme,
  type DataSurface,
  type DataTheme,
} from "@/components/preview/dataDisplay/chrome";
import {
  DATA_SAMPLE,
  type SampleEmptyState,
} from "@/features/variants/data/dataDisplay/sampleContent";
import type {
  EmptyCase,
  EmptyStateSpec,
} from "@/features/variants/data/dataDisplay/emptyStateVariants";
import type { StatusTone } from "@/features/variants/data/dataDisplay/types";
import { withAlpha } from "@/lib/color";

/**
 * One empty-state variant, showing the emptiness case it was designed for.
 *
 * The copy is not decoration here — it is most of the decision. A state that says
 * "No invoices match those filters" and offers to clear them is a different
 * component from one that says "No invoices yet", even when the two share every
 * pixel of framing, so each variant is drawn with its own real words.
 */

const SAMPLE = DATA_SAMPLE.emptyState;

const CASE_CONTENT: Record<EmptyCase, SampleEmptyState> = {
  noData: SAMPLE.noData,
  noResults: SAMPLE.noResults,
  error: SAMPLE.error,
  locked: SAMPLE.locked,
  dropzone: SAMPLE.dropzone,
  onboarding: SAMPLE.onboarding,
};

/** The tone each case carries when the variant asks to be toned. */
const CASE_TONES: Record<EmptyCase, StatusTone> = {
  noData: "neutral",
  noResults: "information",
  error: "error",
  locked: "warning",
  dropzone: "primary",
  onboarding: "primary",
};

export function EmptyStateSpecimen({ spec }: { spec: EmptyStateSpec }) {
  const theme = useDataTheme();
  const ns = dataSurface(theme, "surface");
  const content = CASE_CONTENT[spec.case];
  const tone = statusTokens(theme, CASE_TONES[spec.case]);
  const toned = spec.toned === true;
  const layout = spec.layout ?? "stacked";
  const align = spec.align ?? "center";
  const { y, x } = theme.density(spec.density);

  const frame: CSSProperties = {
    ...frameStyle(theme, ns, spec, toned ? tone.base : undefined),
    width: "100%",
    minWidth: 0,
    padding: `${Math.max(8, y)}px ${Math.max(10, x)}px`,
    display: "flex",
    flexDirection: "column",
    alignItems: align === "center" ? "center" : "flex-start",
    textAlign: align === "center" ? "center" : "start",
    gap: 5,
    position: "relative",
  };

  if (layout === "inline") {
    return (
      <DataStage theme={theme} minHeight="6rem">
        <div
          style={{
            ...frameStyle(theme, ns, spec, toned ? tone.base : undefined),
            width: "100%",
          }}
        >
          {/* An empty table still shows its header: the columns are the promise
              that data belongs here, and removing them loses the context. */}
          <TableHeaderStub theme={theme} ns={ns} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              padding: "14px 10px",
              minWidth: 0,
            }}
          >
            {spec.glyph && spec.glyph !== "none" ? (
              <Glyph icon={content.icon} color={ns.muted} size={13} />
            ) : null}
            <span
              style={{ ...theme.type("small", 0.95), color: ns.muted, ...CLAMP }}
            >
              {SAMPLE.inline}
            </span>
            {spec.actions === "link" ? (
              <span
                style={{
                  ...theme.type("small", 0.92),
                  fontWeight: 600,
                  color: ns.accent,
                  flexShrink: 0,
                }}
              >
                {content.primaryAction}
              </span>
            ) : null}
          </div>
        </div>
      </DataStage>
    );
  }

  return (
    <DataStage theme={theme} minHeight="6.5rem">
      <div style={frame}>
        {layout === "ghosted" ? <GhostRows ns={ns} /> : null}

        <GlyphMark theme={theme} ns={ns} spec={spec} content={content} tone={tone} />

        <span
          style={{
            ...theme.type("button", 1),
            fontWeight: 700,
            color: toned ? tone.onSoft : ns.heading,
            position: "relative",
          }}
        >
          {content.title}
        </span>

        <span
          style={{
            ...theme.type("small", 0.9),
            color: ns.muted,
            position: "relative",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
          }}
        >
          {content.body}
        </span>

        {layout === "checklist" ? (
          <ol
            style={{
              listStyle: "none",
              margin: "2px 0 0",
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 3,
              width: "100%",
            }}
          >
            {SAMPLE.steps.map((step, index) => (
              <li
                key={step}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    ...theme.type("small", 0.8),
                    display: "grid",
                    placeItems: "center",
                    width: 14,
                    height: 14,
                    flexShrink: 0,
                    fontWeight: 700,
                    borderRadius: 999,
                    backgroundColor: tone.soft,
                    color: tone.onSoft,
                  }}
                >
                  {index + 1}
                </span>
                <span
                  style={{
                    ...theme.type("small", 0.9),
                    color: ns.body,
                    ...CLAMP,
                  }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>
        ) : null}

        <Actions
          theme={theme}
          ns={ns}
          spec={spec}
          content={content}
          tone={tone.base}
          onTone={tone.on}
        />
      </div>
    </DataStage>
  );
}

function frameStyle(
  theme: DataTheme,
  ns: DataSurface,
  spec: EmptyStateSpec,
  tone?: string,
): CSSProperties {
  if (spec.frame === "none") {
    return { backgroundColor: "transparent" };
  }

  if (spec.frame === "dashed") {
    return {
      borderRadius: theme.radius(spec.radius, 12),
      border: `${theme.borderWidth}px dashed ${tone ?? ns.border}`,
      backgroundColor: withAlpha(ns.accent, 0.04),
    };
  }

  if (spec.frame === "tinted") {
    return {
      borderRadius: theme.radius(spec.radius, 12),
      backgroundColor: tone ? withAlpha(tone, 0.09) : fieldFill(theme.tokens, 0.4),
    };
  }

  return {
    ...panelStyle(theme, { radius: spec.radius, shadow: spec.shadow }),
    ...(tone ? { borderColor: withAlpha(tone, 0.4) } : null),
  };
}

function GlyphMark({
  theme,
  ns,
  spec,
  content,
  tone,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: EmptyStateSpec;
  content: SampleEmptyState;
  tone: { base: string; soft: string; onSoft: string };
}) {
  const style = spec.glyph ?? "plain";

  if (style === "none") return null;

  if (style === "illustration") {
    return (
      <Glyph icon={content.icon} color={withAlpha(tone.base, 0.35)} size={40} />
    );
  }

  if (style === "plain") {
    return <Glyph icon={content.icon} color={ns.muted} size={16} />;
  }

  return (
    <span
      style={{
        display: "grid",
        placeItems: "center",
        width: 26,
        height: 26,
        flexShrink: 0,
        borderRadius: style === "circle" ? 999 : theme.radius(spec.radius, 8),
        backgroundColor: tone.soft,
        position: "relative",
      }}
    >
      <Glyph icon={content.icon} color={tone.onSoft} size={14} />
    </span>
  );
}

function Actions({
  theme,
  ns,
  spec,
  content,
  tone,
  onTone,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: EmptyStateSpec;
  content: SampleEmptyState;
  tone: string;
  onTone: string;
}) {
  const actions = spec.actions ?? "none";

  if (actions === "none") return null;

  if (actions === "link") {
    return (
      <span
        style={{
          ...theme.type("small", 0.92),
          fontWeight: 600,
          color: ns.accent,
          position: "relative",
        }}
      >
        {content.primaryAction}
      </span>
    );
  }

  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginTop: 2,
        minWidth: 0,
        position: "relative",
      }}
    >
      <span
        style={{
          ...theme.type("small", 0.9),
          fontWeight: 600,
          padding: "3px 9px",
          borderRadius: theme.radius(undefined, 8),
          backgroundColor: tone,
          color: onTone,
          flexShrink: 0,
        }}
      >
        {content.primaryAction}
      </span>
      {actions === "both" ? (
        <span
          style={{
            ...theme.type("small", 0.9),
            fontWeight: 600,
            color: ns.body,
            ...CLAMP,
          }}
        >
          {content.secondaryAction}
        </span>
      ) : null}
    </span>
  );
}

/** The header of the table this empty state is standing inside. */
function TableHeaderStub({ theme, ns }: { theme: DataTheme; ns: DataSurface }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: "5px 8px",
        borderBottom: rule(theme, ns.border),
        backgroundColor: fieldFill(theme.tokens, 0.35),
      }}
    >
      {DATA_SAMPLE.table.columns.map((column) => (
        <span
          key={column.key}
          style={{
            ...theme.type("label", 1),
            color: ns.muted,
            flex: column.width,
            textAlign: column.align === "end" ? "end" : "start",
            ...CLAMP,
          }}
        >
          {column.label}
        </span>
      ))}
    </div>
  );
}

/**
 * A faded stub of the rows that will eventually be here. Deliberately low
 * contrast: any stronger and it reads as content that failed to load.
 */
function GhostRows({ ns }: { ns: DataSurface }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 7,
        padding: "0 12px",
        opacity: 0.5,
      }}
    >
      {[0, 1, 2, 3].map((row) => (
        <span key={row} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: withAlpha(ns.muted, 0.16),
            }}
          />
          <span
            style={{
              flex: 1,
              height: 4,
              borderRadius: 999,
              backgroundColor: withAlpha(ns.muted, 0.16),
            }}
          />
          <span
            style={{
              width: 26,
              height: 4,
              borderRadius: 999,
              backgroundColor: withAlpha(ns.muted, 0.16),
            }}
          />
        </span>
      ))}
    </span>
  );
}
