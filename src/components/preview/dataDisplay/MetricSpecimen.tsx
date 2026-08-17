import type { CSSProperties } from "react";
import {
  CLAMP,
  DataStage,
  DeltaChip,
  DonutGauge,
  Glyph,
  MiniBars,
  ProgressTrack,
  SparkLine,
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
  type SampleMetric,
} from "@/features/variants/data/dataDisplay/sampleContent";
import type { MetricSpec } from "@/features/variants/data/dataDisplay/metricVariants";

/**
 * One metric widget, always showing the same figure.
 *
 * Each chart here is drawn from the sample's own series rather than faked, because
 * the thing being decided is partly whether the product can supply that data at
 * all: a sparkline needs history per tile, a gauge needs a target, and a delta
 * needs last period. The preview makes that cost visible.
 */

const SAMPLE = DATA_SAMPLE.metric;

export function MetricSpecimen({ spec }: { spec: MetricSpec }) {
  const theme = useDataTheme();
  const inverted = spec.frame === "inverted";
  const ns = dataSurface(theme, inverted ? "inverted" : "surface");
  const { y, x } = theme.density(spec.density);

  const frame: CSSProperties = {
    ...frameStyle(theme, spec),
    width: "100%",
    minWidth: 0,
    padding: `${Math.max(7, y)}px ${Math.max(9, x)}px`,
  };

  if (spec.layout === "group") {
    return (
      <DataStage theme={theme} minHeight="6rem">
        <div style={{ ...frame, padding: 0, display: "flex" }}>
          {[SAMPLE.primary, SAMPLE.secondary[1]].map((metric, index) => (
            <div
              key={metric.label}
              style={{
                flex: 1,
                minWidth: 0,
                padding: `${Math.max(7, y)}px ${Math.max(8, x - 2)}px`,
                borderLeft: index === 0 ? undefined : rule(theme, ns.border),
              }}
            >
              <Body theme={theme} ns={ns} spec={spec} metric={metric} compact />
            </div>
          ))}
        </div>
      </DataStage>
    );
  }

  return (
    <DataStage theme={theme} minHeight="6rem">
      <div style={frame}>
        <Body theme={theme} ns={ns} spec={spec} metric={SAMPLE.primary} />
      </div>
    </DataStage>
  );
}

/** Frame, fill, corners, depth and the optional tone rule. */
function frameStyle(theme: DataTheme, spec: MetricSpec): CSSProperties {
  const tone = statusTokens(theme, SAMPLE.primary.tone);

  if (spec.frame === "plain") {
    return { backgroundColor: "transparent" };
  }

  if (spec.frame === "tinted") {
    return {
      borderRadius: theme.radius(spec.radius, 12),
      backgroundColor: tone.soft,
    };
  }

  const base = panelStyle(theme, {
    tone: spec.frame === "inverted" ? "inverted" : "surface",
    radius: spec.radius,
    shadow: spec.shadow,
  });

  if (spec.frame === "accentTop") {
    return { ...base, borderTop: `3px solid ${tone.base}` };
  }

  return base;
}

/**
 * The widget's contents. Shared by the single-tile layouts and by each column of
 * the KPI strip, so a strip column is demonstrably the same widget with less room
 * rather than a second design.
 */
function Body({
  theme,
  ns,
  spec,
  metric,
  compact = false,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: MetricSpec;
  metric: SampleMetric;
  compact?: boolean;
}) {
  const chart = spec.chart ?? "none";
  const split = spec.layout === "split";
  const tone = statusTokens(theme, metric.tone);
  // On a dark tile the accent has to come from the tile's own ink, or the chart
  // disappears into the background on half the palettes.
  const chartColor = ns.onDark ? ns.accent : tone.base;

  const label = (
    <span
      style={{
        ...theme.type("label", compact ? 0.95 : 1.05),
        color: ns.muted,
        display: "block",
        ...CLAMP,
      }}
    >
      {metric.label}
    </span>
  );

  const value = (
    <span
      style={{
        ...theme.type("heading", spec.hero ? 0.95 : compact ? 0.6 : 0.72),
        color: ns.heading,
        display: "block",
        lineHeight: 1.1,
        fontVariantNumeric: "tabular-nums",
        ...CLAMP,
      }}
    >
      {metric.value}
    </span>
  );

  const delta =
    spec.delta && spec.delta !== "none" ? (
      <DeltaChip
        theme={theme}
        delta={metric.delta}
        direction={metric.direction}
        positive={metric.positive}
        style={spec.delta}
      />
    ) : null;

  const heading = (
    <div style={{ minWidth: 0, flex: 1 }}>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          minWidth: 0,
        }}
      >
        {spec.icon === "plain" ? (
          <Glyph icon={metric.icon} color={ns.muted} size={12} />
        ) : null}
        {label}
      </span>
      <span
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 6,
          minWidth: 0,
          marginTop: 2,
        }}
      >
        {value}
        {spec.delta === "text" ? delta : null}
      </span>
      {spec.delta === "pill" ? (
        <span style={{ display: "inline-flex", marginTop: 4 }}>{delta}</span>
      ) : null}
      {spec.caption ? (
        <span
          style={{
            ...theme.type("small", 0.85),
            color: ns.muted,
            display: "block",
            marginTop: 2,
            ...CLAMP,
          }}
        >
          {metric.caption}
        </span>
      ) : null}
    </div>
  );

  if (split) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
        {spec.icon === "tile" ? (
          <IconTile theme={theme} metric={metric} spec={spec} />
        ) : null}
        {heading}
        {chart === "donut" ? (
          <span
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              flexShrink: 0,
            }}
          >
            <DonutGauge
              theme={theme}
              percent={metric.percent}
              color={chartColor}
              size={46}
            />
            {spec.target ? (
              <span
                style={{ ...theme.type("small", 0.76), color: ns.muted }}
              >
                {SAMPLE.gaugeCaption}
              </span>
            ) : null}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: chart === "none" ? 0 : 6,
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        {spec.icon === "tile" ? (
          <IconTile theme={theme} metric={metric} spec={spec} />
        ) : null}
        {heading}
      </div>

      {chart === "spark" ? (
        <SparkLine
          series={metric.series}
          color={chartColor}
          height={spec.hero ? 30 : 24}
        />
      ) : null}

      {chart === "bars" ? (
        <MiniBars
          theme={theme}
          series={metric.series}
          color={chartColor}
          labels={SAMPLE.barLabels}
          height={26}
        />
      ) : null}

      {chart === "progress" ? (
        <span style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <ProgressTrack
            theme={theme}
            percent={metric.percent}
            color={chartColor}
          />
          {spec.target ? (
            <span
              style={{ ...theme.type("small", 0.82), color: ns.muted, ...CLAMP }}
            >
              {metric.target}
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}

function IconTile({
  theme,
  metric,
  spec,
}: {
  theme: DataTheme;
  metric: SampleMetric;
  spec: MetricSpec;
}) {
  const tone = statusTokens(theme, metric.tone);

  return (
    <span
      style={{
        display: "grid",
        placeItems: "center",
        width: 26,
        height: 26,
        flexShrink: 0,
        borderRadius: theme.radius(spec.radius, 8),
        backgroundColor: tone.soft,
      }}
    >
      <Glyph icon={metric.icon} color={tone.onSoft} size={14} />
    </span>
  );
}
