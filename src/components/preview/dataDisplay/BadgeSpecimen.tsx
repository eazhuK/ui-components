import {
  BadgeChip,
  CLAMP,
  CountBadge,
  DataStage,
  dataSurface,
  useDataTheme,
} from "@/components/preview/dataDisplay/chrome";
import type { BadgeSpec } from "@/features/variants/data/dataDisplay/badgeVariants";
import { DATA_SAMPLE } from "@/features/variants/data/dataDisplay/sampleContent";

/**
 * One badge variant, drawn as the whole status set rather than a single pill.
 *
 * That is the entire point of this specimen: a badge style has to hold success,
 * warning, error and neutral side by side on the selected palette. Showing one
 * green "Paid" would hide the only failure mode that matters — an amber that goes
 * illegible, or an outline that vanishes on a dark surface.
 */

const SAMPLE = DATA_SAMPLE.badge;

export function BadgeSpecimen({ spec }: { spec: BadgeSpec }) {
  const theme = useDataTheme();
  const ns = dataSurface(theme, "surface");
  const content = spec.content ?? "statuses";

  return (
    <DataStage theme={theme} minHeight="5.5rem" align="center">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 7,
          width: "100%",
          minWidth: 0,
        }}
      >
        {content === "count" ? (
          <>
            {SAMPLE.counts.map((entry) => (
              <span
                key={entry.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    ...theme.type("small", 0.95),
                    color: ns.body,
                    fontWeight: 600,
                    ...CLAMP,
                  }}
                >
                  {entry.label}
                </span>
                <CountBadge
                  theme={theme}
                  value={entry.value}
                  tone={entry.tone}
                  spec={spec}
                />
              </span>
            ))}
          </>
        ) : null}

        {content === "chips" ? (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 5,
            }}
          >
            {SAMPLE.chips.map((chip) => (
              <BadgeChip
                key={chip.label}
                theme={theme}
                label={chip.label}
                tone={chip.tone}
                spec={spec}
                onSurface={ns.background}
              />
            ))}
          </div>
        ) : null}

        {content === "statuses" ? (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              // A ghost badge has no box, so it needs a wider gap to stay a set
              // of four things rather than one run of text.
              gap: spec.fill === "ghost" ? "6px 12px" : "6px 7px",
            }}
          >
            {SAMPLE.statuses.map((status) => (
              <BadgeChip
                key={status.label}
                theme={theme}
                label={status.label}
                tone={status.tone}
                spec={spec}
                onSurface={ns.background}
              />
            ))}
          </div>
        ) : null}

        {/* Every variant also shows itself in the place badges actually live: at
            the end of a row of text, where vertical rhythm and baseline matter. */}
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            maxWidth: "100%",
            minWidth: 0,
          }}
        >
          <span
            style={{
              ...theme.type("small", 0.92),
              color: ns.muted,
              ...CLAMP,
            }}
          >
            INV-2318
          </span>
          <BadgeChip
            theme={theme}
            label={SAMPLE.highlight.label}
            tone={SAMPLE.highlight.tone}
            spec={spec}
            onSurface={ns.background}
          />
        </span>
      </div>
    </DataStage>
  );
}
