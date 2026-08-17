import {
  FieldFrame,
  FieldGlyph,
  SpecimenStage,
  ValueRow,
  fieldBoxStyle,
  fieldPadding,
} from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { CalendarIcon, CloseIcon } from "@/components/ui/icons";
import type { DateInputSpec } from "@/features/variants/data/formControls/dateInputVariants";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";

/**
 * One date input variant. The field surfaces come from the shared chrome; this
 * file owns the date-specific arrangements — split parts, an open month grid, a
 * range, a trigger button, preset chips.
 */
export function DateInputSpecimen({ spec }: { spec: DateInputSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.dateInput;
  const isError = spec.state === "error";

  const helper =
    spec.helper === "error"
      ? sample.error
      : spec.helper === "hint"
        ? sample.helper
        : null;

  return (
    <SpecimenStage theme={theme}>
      <FieldFrame
        theme={theme}
        chrome={spec}
        label={sample.label}
        helper={helper}
        helperTone={isError ? "error" : "muted"}
        // The segmented and preset layouts place their own boxes, so the frame
        // hands over an unstyled slot rather than a field.
        boxStyle={
          spec.pattern === "segmented" || spec.pattern === "presets"
            ? {
                padding: 0,
                border: "none",
                backgroundColor: "transparent",
                boxShadow: "none",
              }
            : undefined
        }
      >
        <Value theme={theme} spec={spec} />
      </FieldFrame>

      {spec.pattern === "calendar" ? (
        <MonthGrid theme={theme} spec={spec} />
      ) : null}
    </SpecimenStage>
  );
}

function Value({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: DateInputSpec;
}) {
  const sample = FORM_SAMPLE.dateInput;
  const { roles, surface } = theme.tokens;

  const glyph = (
    <FieldGlyph
      theme={theme}
      icon={CalendarIcon}
      tone={spec.state === "error" ? "error" : "muted"}
    />
  );

  switch (spec.pattern) {
    case "segmented":
      return (
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          {[sample.parts.day, sample.parts.month, sample.parts.year].map(
            (part) => (
              <span
                key={part}
                style={{
                  ...fieldBoxStyle(theme, spec),
                  ...fieldPadding(theme, spec),
                  ...theme.type("paragraph"),
                  textAlign: "center",
                  // Year needs twice the room of a day, so the parts are
                  // weighted rather than given equal widths.
                  flex: part === sample.parts.year ? 1.4 : 1,
                }}
              >
                {part}
              </span>
            ),
          )}
          {glyph}
        </span>
      );

    case "range":
      return (
        <span
          style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}
        >
          {spec.iconSide === "leading" ? glyph : null}
          <span style={{ ...theme.type("paragraph"), color: surface.heading }}>
            {sample.value}
          </span>
          <span style={{ ...theme.type("small"), color: surface.muted }}>→</span>
          <span style={{ ...theme.type("paragraph"), color: surface.heading }}>
            {sample.rangeEnd}
          </span>
        </span>
      );

    case "trigger-button":
      return (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            ...theme.type("button"),
            color: roles.primary.base,
          }}
        >
          <CalendarIcon
            style={{ width: 15, height: 15, color: roles.primary.base }}
          />
          {sample.value}
        </span>
      );

    case "presets":
      return (
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              ...fieldBoxStyle(theme, spec),
              ...fieldPadding(theme, spec),
              flex: 1,
              minWidth: 0,
            }}
          >
            <ValueRow theme={theme} value={sample.value} trailing={glyph} />
          </span>
          {sample.presets.map((preset) => (
            <span
              key={preset}
              style={{
                ...theme.type("small"),
                padding: "4px 8px",
                borderRadius: theme.radius(spec.radius, 999),
                border: `${theme.borderWidth}px solid ${surface.border}`,
                color: surface.body,
                whiteSpace: "nowrap",
              }}
            >
              {preset}
            </span>
          ))}
        </span>
      );

    default:
      return (
        <ValueRow
          theme={theme}
          value={sample.value}
          leading={spec.iconSide === "leading" ? glyph : null}
          trailing={
            spec.state === "error" ? (
              <FieldGlyph theme={theme} icon={CloseIcon} tone="error" size={14} />
            ) : spec.iconSide === "trailing" ? (
              glyph
            ) : null
          }
        />
      );
  }
}

/** Three weeks of a month, enough to show the selected day in context. */
const WEEKS = [
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
];

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

function MonthGrid({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: DateInputSpec;
}) {
  const { roles, surface } = theme.tokens;
  const selected = Number(FORM_SAMPLE.dateInput.parts.day);

  return (
    <div
      style={{
        marginTop: 6,
        padding: 8,
        borderRadius: theme.radius(spec.radius, 12),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        backgroundColor: surface.surface,
        boxShadow: theme.shadow("raised"),
      }}
    >
      <div
        style={{
          ...theme.type("small"),
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 5,
          color: surface.heading,
          fontWeight: 600,
        }}
      >
        <span>August 2026</span>
        <span aria-hidden="true" style={{ color: surface.muted }}>
          ‹ ›
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          gap: 2,
          textAlign: "center",
        }}
      >
        {WEEKDAYS.map((day, index) => (
          <span
            key={`${day}-${index}`}
            style={{ ...theme.type("small", 0.85), color: surface.muted }}
          >
            {day}
          </span>
        ))}

        {WEEKS.flat().map((day) => {
          const isSelected = day === selected;

          return (
            <span
              key={day}
              style={{
                ...theme.type("small", 0.95),
                padding: "2px 0",
                borderRadius: theme.radius(spec.radius, 6),
                backgroundColor: isSelected ? roles.primary.base : "transparent",
                color: isSelected ? roles.primary.on : surface.body,
                fontWeight: isSelected ? 600 : undefined,
              }}
            >
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
}
