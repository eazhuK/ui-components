import type { CSSProperties } from "react";
import {
  NavGlyph,
  NavStage,
  navContainerStyle,
  navSurface,
  useNavTheme,
  type NavSurface,
  type NavTheme,
} from "@/components/preview/navigation/chrome";
import { CheckIcon } from "@/components/ui/icons";
import { NAV_SAMPLE } from "@/features/variants/data/navigation/sampleContent";
import type { StepperSpec } from "@/features/variants/data/navigation/stepperVariants";
import { withAlpha } from "@/lib/color";

/**
 * One stepper variant. All ten are two steps into the same four-step flow, so
 * the comparison is about what each pattern is willing to promise: which steps
 * exist, what they are called, and how much is left.
 */

const SAMPLE = NAV_SAMPLE.stepper;
const STEPS = SAMPLE.steps;
const LAST = STEPS.length - 1;

type StepState = "done" | "current" | "upcoming";

function stateOf(index: number): StepState {
  if (index < SAMPLE.currentIndex) return "done";
  if (index === SAMPLE.currentIndex) return "current";

  return "upcoming";
}

export function StepperSpecimen({ spec }: { spec: StepperSpec }) {
  const theme = useNavTheme();
  const ns = navSurface(theme, spec.tone);

  return (
    <NavStage theme={theme} minHeight="5.25rem">
      <div style={{ width: "100%", minWidth: 0 }}>
        <Body theme={theme} ns={ns} spec={spec} />
      </div>
    </NavStage>
  );
}

function Body({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
}) {
  switch (spec.pattern) {
    case "horizontal":
      return <HorizontalRail theme={theme} ns={ns} spec={spec} />;
    case "vertical":
    case "checklist":
      return <Column theme={theme} ns={ns} spec={spec} />;
    case "cards":
      return <Cards theme={theme} ns={ns} spec={spec} />;
    case "ribbon":
      return <Ribbon theme={theme} ns={ns} spec={spec} />;
    case "bar":
      return <Bar theme={theme} ns={ns} />;
    case "segments":
      return <Segments theme={theme} ns={ns} />;
    case "compact":
      return <Compact theme={theme} ns={ns} />;
    case "dots":
      return <Dots theme={theme} ns={ns} spec={spec} />;
  }
}

/* ------------------------------------------------------------------ markers */

/** The status a marker carries visually, spelled out for assistive technology. */
function StatusText({ state }: { state: StepState }) {
  return <span className="sr-only">{SAMPLE.status[state]}</span>;
}

function Marker({
  theme,
  ns,
  spec,
  index,
  state,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
  index: number;
  state: StepState;
}) {
  const size = spec.marker === "tick" ? 15 : spec.heavy ? 21 : 18;
  const ticked =
    state === "done" && (spec.tickCompleted || spec.marker === "tick");

  const base: CSSProperties = {
    ...theme.type("small", 0.86),
    display: "grid",
    placeItems: "center",
    width: size,
    height: size,
    flexShrink: 0,
    borderRadius: 999,
    fontWeight: 700,
    lineHeight: 1,
  };

  if (state === "done") {
    Object.assign(base, {
      backgroundColor: ns.accent,
      color: ns.onAccent,
    });
  } else if (state === "current") {
    // The current step is the only one that gets a halo, so it stays findable
    // even where completed steps are filled in the same colour.
    Object.assign(
      base,
      spec.marker === "tick"
        ? {
            border: `2px solid ${ns.accent}`,
            color: ns.accent,
          }
        : {
            backgroundColor: ns.accent,
            color: ns.onAccent,
            boxShadow: `0 0 0 3px ${withAlpha(ns.accent, 0.2)}`,
          },
    );
  } else {
    Object.assign(base, {
      border: `${theme.borderWidth}px solid ${ns.divider}`,
      color: ns.muted,
    });
  }

  return (
    <span aria-hidden="true" style={base}>
      {ticked ? (
        <CheckIcon style={{ width: size * 0.6, height: size * 0.6 }} />
      ) : spec.marker === "icon" ? (
        <NavGlyph
          icon={STEPS[index].icon}
          color={state === "upcoming" ? ns.muted : ns.onAccent}
          size={size * 0.58}
        />
      ) : spec.marker === "dot" ? null : spec.marker === "tick" ? null : (
        index + 1
      )}
    </span>
  );
}

/** The rule between two markers, filled where the flow has already been. */
function Connector({
  theme,
  ns,
  spec,
  passed,
  vertical = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
  /** True once the step before it is complete. */
  passed: boolean;
  vertical?: boolean;
}) {
  const thickness = spec.heavy ? 3 : Math.max(1, theme.borderWidth);
  const color = passed ? ns.accent : ns.divider;

  if (spec.connector === "none") return null;

  const dashed = spec.connector === "dashed";

  return (
    <span
      aria-hidden="true"
      style={
        vertical
          ? {
              flex: 1,
              minHeight: 10,
              width: dashed ? 0 : thickness,
              marginTop: 2,
              alignSelf: "center",
              backgroundColor: dashed ? "transparent" : color,
              borderLeft: dashed ? `${thickness}px dashed ${color}` : undefined,
            }
          : {
              flex: 1,
              minWidth: 6,
              height: dashed ? 0 : thickness,
              margin: `0 ${spec.heavy ? 4 : 3}px`,
              backgroundColor: dashed ? "transparent" : color,
              borderTop: dashed ? `${thickness}px dashed ${color}` : undefined,
            }
      }
    />
  );
}

/** A step's name, and its hint where the variant makes room for one. */
function StepText({
  theme,
  ns,
  spec,
  index,
  state,
  align = "center",
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
  index: number;
  state: StepState;
  align?: "center" | "start";
}) {
  if (spec.labels === "none") return null;

  const color =
    state === "current" ? ns.heading : state === "done" ? ns.body : ns.muted;

  return (
    <span
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        gap: 1,
        minWidth: 0,
        textAlign: align === "center" ? "center" : "start",
      }}
    >
      <span
        style={{
          ...theme.type("small", 0.94),
          fontWeight: state === "current" ? 700 : 500,
          color,
          maxWidth: "100%",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {STEPS[index].label}
      </span>
      {spec.labels === "label-hint" ? (
        <span
          style={{
            ...theme.type("small", 0.84),
            color: ns.muted,
            maxWidth: "100%",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {STEPS[index].hint}
        </span>
      ) : null}
    </span>
  );
}

const LIST_RESET: CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: 0,
  minWidth: 0,
};

/* ----------------------------------------------------------------- patterns */

function HorizontalRail({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
}) {
  return (
    <ol style={{ ...LIST_RESET, display: "flex", alignItems: "flex-start" }}>
      {STEPS.map((step, index) => {
        const state = stateOf(index);

        return (
          <li
            key={step.label}
            aria-current={state === "current" ? "step" : undefined}
            style={{
              display: "flex",
              alignItems: "flex-start",
              minWidth: 0,
              flex: index === LAST ? "0 1 auto" : "1 1 auto",
            }}
          >
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                minWidth: 0,
              }}
            >
              <Marker
                theme={theme}
                ns={ns}
                spec={spec}
                index={index}
                state={state}
              />
              <StepText
                theme={theme}
                ns={ns}
                spec={spec}
                index={index}
                state={state}
              />
              <StatusText state={state} />
            </span>

            {index === LAST ? null : (
              <Connector
                theme={theme}
                ns={ns}
                spec={spec}
                passed={index < SAMPLE.currentIndex}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** The vertical timeline and the checklist: same column, different marker. */
function Column({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
}) {
  return (
    <ol style={{ ...LIST_RESET, display: "flex", flexDirection: "column" }}>
      {STEPS.map((step, index) => {
        const state = stateOf(index);
        const last = index === LAST;

        return (
          <li
            key={step.label}
            aria-current={state === "current" ? "step" : undefined}
            style={{ display: "flex", gap: 8, minWidth: 0 }}
          >
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <Marker
                theme={theme}
                ns={ns}
                spec={spec}
                index={index}
                state={state}
              />
              {last ? null : (
                <Connector
                  theme={theme}
                  ns={ns}
                  spec={spec}
                  passed={index < SAMPLE.currentIndex}
                  vertical
                />
              )}
            </span>

            <span
              style={{
                minWidth: 0,
                paddingBottom: last ? 0 : 7,
                paddingTop: 1,
              }}
            >
              <StepText
                theme={theme}
                ns={ns}
                spec={spec}
                index={index}
                state={state}
                align="start"
              />
              <StatusText state={state} />
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** One panel per step, the current one lifted. */
function Cards({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
}) {
  return (
    <ol
      style={{
        ...LIST_RESET,
        display: "grid",
        gridTemplateColumns: `repeat(${STEPS.length}, minmax(0, 1fr))`,
        gap: 4,
      }}
    >
      {STEPS.map((step, index) => {
        const state = stateOf(index);
        const current = state === "current";

        return (
          <li
            key={step.label}
            aria-current={current ? "step" : undefined}
            style={{
              ...navContainerStyle(theme, ns, {
                edge: spec.edge,
                radius: spec.radius,
                maxRadius: 10,
                shadow: current ? spec.shadow : undefined,
              }),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: "6px 4px",
              minWidth: 0,
              borderColor: current ? ns.accent : ns.border,
            }}
          >
            <Marker
              theme={theme}
              ns={ns}
              spec={spec}
              index={index}
              state={state}
            />
            <StepText
              theme={theme}
              ns={ns}
              spec={spec}
              index={index}
              state={state}
            />
            <StatusText state={state} />
          </li>
        );
      })}
    </ol>
  );
}

/** Interlocking arrows, filled up to the current step. */
function Ribbon({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
}) {
  const notch = 6;
  const radius = theme.radius(spec.radius, 4);

  return (
    <ol style={{ ...LIST_RESET, display: "flex", overflow: "hidden" }}>
      {STEPS.map((step, index) => {
        const state = stateOf(index);
        const filled = state !== "upcoming";

        return (
          <li
            key={step.label}
            aria-current={state === "current" ? "step" : undefined}
            style={{
              minWidth: 0,
              flex: "1 1 0",
              marginLeft: index === 0 ? 0 : -notch,
              zIndex: STEPS.length - index,
            }}
          >
            <span
              style={{
                ...theme.type("small", 0.86),
                display: "block",
                padding: `4px ${notch + 5}px 4px ${index === 0 ? 6 : notch + 6}px`,
                fontWeight: state === "current" ? 700 : 500,
                backgroundColor: filled
                  ? state === "current"
                    ? ns.accent
                    : ns.softAccent
                  : withAlpha(ns.divider, 0.45),
                color: filled
                  ? state === "current"
                    ? ns.onAccent
                    : ns.onSoftAccent
                  : ns.muted,
                borderRadius:
                  index === 0
                    ? `${radius}px 0 0 ${radius}px`
                    : index === LAST
                      ? `0 ${radius}px ${radius}px 0`
                      : 0,
                clipPath: `polygon(0 0, calc(100% - ${notch}px) 0, 100% 50%, calc(100% - ${notch}px) 100%, 0 100%${index === 0 ? "" : `, ${notch}px 50%`})`,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {step.label}
            </span>
            <StatusText state={state} />
          </li>
        );
      })}
    </ol>
  );
}

/** A continuous bar with the current step named beside its percentage. */
function Bar({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, minWidth: 0 }}>
      <div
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
            ...theme.type("small", 0.98),
            fontWeight: 700,
            color: ns.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {SAMPLE.currentLabel}
        </span>
        <span
          style={{ ...theme.type("small", 0.9), color: ns.muted, flexShrink: 0 }}
        >
          {SAMPLE.progress}
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={SAMPLE.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={SAMPLE.progress}
        style={{
          height: 5,
          borderRadius: 999,
          backgroundColor: withAlpha(ns.divider, 0.6),
          overflow: "hidden",
        }}
      >
        <span
          style={{
            display: "block",
            width: `${SAMPLE.percent}%`,
            height: "100%",
            backgroundColor: ns.accent,
          }}
        />
      </div>
    </div>
  );
}

/** The same bar, divided into one segment per step. */
function Segments({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, minWidth: 0 }}>
      <ol style={{ ...LIST_RESET, display: "flex", gap: 3 }}>
        {STEPS.map((step, index) => {
          const state = stateOf(index);

          return (
            <li
              key={step.label}
              aria-current={state === "current" ? "step" : undefined}
              style={{ flex: 1 }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: "block",
                  height: 5,
                  borderRadius: 999,
                  backgroundColor:
                    state === "upcoming"
                      ? withAlpha(ns.divider, 0.6)
                      : state === "current"
                        ? ns.accent
                        : withAlpha(ns.accent, 0.55),
                }}
              />
              <StatusText state={state} />
            </li>
          );
        })}
      </ol>

      <div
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
            ...theme.type("small", 0.98),
            fontWeight: 700,
            color: ns.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {SAMPLE.currentLabel}
        </span>
        <span
          style={{ ...theme.type("small", 0.9), color: ns.muted, flexShrink: 0 }}
        >
          {SAMPLE.progress}
        </span>
      </div>
    </div>
  );
}

/** Position, name and a slim rail on as little vertical room as possible. */
function Compact({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
      <span
        style={{
          ...theme.type("small", 0.96),
          display: "flex",
          alignItems: "center",
          gap: 5,
          minWidth: 0,
          color: ns.muted,
        }}
      >
        {SAMPLE.progress}
        <span aria-hidden="true">·</span>
        <span
          style={{
            fontWeight: 700,
            color: ns.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {SAMPLE.currentLabel}
        </span>
      </span>

      <div
        role="progressbar"
        aria-valuenow={SAMPLE.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={SAMPLE.progress}
        style={{
          height: 3,
          borderRadius: 999,
          backgroundColor: withAlpha(ns.divider, 0.6),
          overflow: "hidden",
        }}
      >
        <span
          style={{
            display: "block",
            width: `${SAMPLE.percent}%`,
            height: "100%",
            backgroundColor: ns.accent,
          }}
        />
      </div>
    </div>
  );
}

/** Dots and a count: the flow present but unnamed. */
function Dots({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: StepperSpec;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
      }}
    >
      <ol style={{ ...LIST_RESET, display: "flex", alignItems: "center", gap: 6 }}>
        {STEPS.map((step, index) => {
          const state = stateOf(index);

          return (
            <li
              key={step.label}
              aria-current={state === "current" ? "step" : undefined}
              style={{ display: "flex" }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: state === "current" ? 18 : 7,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor:
                    state === "upcoming"
                      ? withAlpha(ns.muted, 0.3)
                      : state === "current"
                        ? ns.accent
                        : withAlpha(ns.accent, 0.5),
                  ...(spec.heavy ? { height: 9 } : null),
                }}
              />
              <StatusText state={state} />
            </li>
          );
        })}
      </ol>

      <span style={{ ...theme.type("small", 0.94), color: ns.muted }}>
        {SAMPLE.progress}
      </span>
    </div>
  );
}
