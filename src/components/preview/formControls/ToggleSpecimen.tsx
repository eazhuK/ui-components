import { SpecimenStage } from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { CheckIcon } from "@/components/ui/icons";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import type {
  ToggleSize,
  ToggleSpec,
} from "@/features/variants/data/formControls/toggleVariants";
import { withAlpha } from "@/lib/color";

/**
 * One toggle variant, always shown in its on state — a switch is judged on how
 * clearly "on" reads, and an off switch is mostly empty track.
 */
export function ToggleSpecimen({ spec }: { spec: ToggleSpec }) {
  const theme = useFormControlTheme();

  if (spec.pattern === "card-row") {
    return (
      <SpecimenStage theme={theme}>
        <CardRow theme={theme} spec={spec} />
      </SpecimenStage>
    );
  }

  return (
    <SpecimenStage theme={theme}>
      <InlineRow theme={theme} spec={spec} />
    </SpecimenStage>
  );
}

const SIZES: Record<ToggleSize, { width: number; height: number; knob: number }> =
  {
    sm: { width: 26, height: 15, knob: 11 },
    md: { width: 34, height: 19, knob: 15 },
    lg: { width: 46, height: 26, knob: 21 },
  };

/** The switch itself, on. */
function Switch({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: ToggleSpec;
}) {
  const { roles } = theme.tokens;
  const size = SIZES[spec.size];
  // A labelled track has to hold a word, so it is widened rather than squeezing
  // the type down until it is unreadable.
  const width = spec.trackLabels ? size.width + 16 : size.width;
  const inset = (size.height - size.knob) / 2;
  const outlined = spec.track === "outline";

  const trackRadius =
    spec.track === "square" ? theme.radius(spec.radius, 5) : 999;

  return (
    <span
      role="switch"
      aria-checked="true"
      style={{
        position: "relative",
        display: "inline-block",
        width,
        height: size.height,
        flexShrink: 0,
        borderRadius: trackRadius,
        backgroundColor: outlined ? "transparent" : roles.primary.base,
        // Only the outlined track carries a border, and always at 2px: a heavier
        // project border width would eat the room the knob needs.
        border: outlined ? `2px solid ${roles.primary.base}` : "none",
        boxSizing: "border-box",
      }}
    >
      {spec.trackLabels ? (
        <span
          style={{
            ...theme.type("small", 0.85),
            position: "absolute",
            left: 7,
            top: "50%",
            transform: "translateY(-50%)",
            color: roles.primary.on,
            lineHeight: 1,
          }}
        >
          {FORM_SAMPLE.toggle.onLabel}
        </span>
      ) : null}

      <span
        style={{
          position: "absolute",
          top: outlined ? inset - 2 : inset,
          right: outlined ? inset - 2 : inset,
          width: size.knob,
          height: size.knob,
          borderRadius: spec.track === "square" ? Math.max(2, trackRadius - 2) : 999,
          backgroundColor: outlined ? roles.primary.base : roles.primary.on,
          boxShadow: theme.shadow(spec.shadow ?? "none"),
          display: "grid",
          placeItems: "center",
          color: outlined ? roles.primary.on : roles.primary.base,
        }}
      >
        {spec.knobIcon ? (
          <CheckIcon style={{ width: size.knob - 5, height: size.knob - 5 }} />
        ) : null}
      </span>
    </span>
  );
}

/** Two joined buttons standing in for the sliding track. */
function SegmentedSwitch({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: ToggleSpec;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.toggle;

  return (
    <span
      style={{
        display: "inline-flex",
        flexShrink: 0,
        borderRadius: theme.radius(spec.radius, 999),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        overflow: "hidden",
      }}
    >
      {[sample.onLabel, sample.offLabel].map((label, index) => {
        const active = index === 0;

        return (
          <span
            key={label}
            style={{
              ...theme.type("small"),
              padding: `${y}px ${x + 2}px`,
              backgroundColor: active ? roles.primary.base : "transparent",
              color: active ? roles.primary.on : surface.muted,
              boxShadow: active
                ? undefined
                : `inset 1px 0 0 0 ${withAlpha(surface.border, 0.9)}`,
            }}
          >
            {label}
          </span>
        );
      })}
    </span>
  );
}

function Label({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: ToggleSpec;
}) {
  const { surface } = theme.tokens;
  const sample = FORM_SAMPLE.toggle;

  return (
    <span style={{ minWidth: 0, flex: 1 }}>
      <span
        style={{
          ...theme.type("paragraph"),
          display: "block",
          color: surface.heading,
        }}
      >
        {sample.label}
      </span>
      {spec.helper ? (
        <span
          style={{
            ...theme.type("small"),
            display: "block",
            marginTop: 1,
            color: surface.muted,
          }}
        >
          {sample.helper}
        </span>
      ) : null}
    </span>
  );
}

function InlineRow({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: ToggleSpec;
}) {
  const { roles } = theme.tokens;

  return (
    <span
      style={{
        display: "flex",
        alignItems: spec.helper ? "flex-start" : "center",
        gap: 10,
      }}
    >
      {spec.pattern === "segmented" ? (
        <SegmentedSwitch theme={theme} spec={spec} />
      ) : (
        <Switch theme={theme} spec={spec} />
      )}

      <Label theme={theme} spec={spec} />

      {spec.pattern === "status" ? (
        <span
          style={{
            ...theme.type("small"),
            flexShrink: 0,
            padding: "2px 8px",
            borderRadius: 999,
            backgroundColor: roles.success.soft,
            color: roles.success.onSoft,
          }}
        >
          {FORM_SAMPLE.toggle.onLabel}
        </span>
      ) : null}
    </span>
  );
}

function CardRow({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: ToggleSpec;
}) {
  const { surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);

  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: `${y + 2}px ${x}px`,
        borderRadius: theme.radius(spec.radius, 14),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        backgroundColor: surface.surface,
        boxShadow: theme.shadow("soft"),
      }}
    >
      <Label theme={theme} spec={spec} />
      <Switch theme={theme} spec={spec} />
    </span>
  );
}
