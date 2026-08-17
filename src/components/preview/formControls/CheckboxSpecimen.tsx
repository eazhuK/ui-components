import type { CSSProperties, ReactNode } from "react";
import { SpecimenStage } from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { CheckIcon } from "@/components/ui/icons";
import type { CheckboxSpec } from "@/features/variants/data/formControls/checkboxVariants";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One checkbox variant. `Box` is the tick target itself; everything else here is
 * about what surrounds it, since the arrangement — inline, card, row, chip — is
 * what actually differs between these ten.
 */
export function CheckboxSpecimen({ spec }: { spec: CheckboxSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.checkbox;

  switch (spec.pattern) {
    case "card":
      return (
        <SpecimenStage theme={theme}>
          <SelectableCard theme={theme} spec={spec} />
        </SpecimenStage>
      );

    case "list-row":
      return (
        <SpecimenStage theme={theme}>
          <RowList theme={theme} spec={spec} tinted={false} />
        </SpecimenStage>
      );

    case "tinted-row":
      return (
        <SpecimenStage theme={theme}>
          <RowList theme={theme} spec={spec} tinted />
        </SpecimenStage>
      );

    case "chip":
      return (
        <SpecimenStage theme={theme}>
          <ChipSet theme={theme} spec={spec} />
        </SpecimenStage>
      );

    case "group":
      return (
        <SpecimenStage theme={theme}>
          <IndeterminateGroup theme={theme} spec={spec} />
        </SpecimenStage>
      );

    case "standard":
      return (
        <SpecimenStage theme={theme}>
          <Option
            theme={theme}
            spec={spec}
            checked
            label={sample.label}
            helper={spec.helper ? sample.helper : null}
          />
        </SpecimenStage>
      );
  }
}

/** The tick target: shape, fill and state, and nothing else. */
function Box({
  theme,
  spec,
  state,
}: {
  theme: FormControlTheme;
  spec: CheckboxSpec;
  state: "on" | "off" | "mixed";
}) {
  const { roles, surface } = theme.tokens;
  const width = spec.heavy ? 2 : theme.borderWidth;
  const size = 16;

  const radius =
    spec.shape === "circle"
      ? 999
      : spec.shape === "square"
        ? 0
        : theme.radius(spec.radius, 6);

  const filled = state !== "off" && spec.fill !== "outline";
  const background =
    !filled
      ? "transparent"
      : spec.fill === "soft"
        ? roles.primary.soft
        : roles.primary.base;

  const mark =
    spec.fill === "solid" ? roles.primary.on : roles.primary.onSoft;

  return (
    <span
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: radius,
        border: `${width}px solid ${state === "off" ? surface.muted : roles.primary.base}`,
        backgroundColor: background,
        display: "grid",
        placeItems: "center",
        color: spec.fill === "outline" ? roles.primary.base : mark,
      }}
    >
      {state === "on" ? (
        <CheckIcon style={{ width: size - 5, height: size - 5 }} />
      ) : null}
      {/* The partial state is a bar, never a tick — a tick would claim the whole
          group is selected. */}
      {state === "mixed" ? (
        <span
          style={{
            width: size - 7,
            height: 2,
            borderRadius: 1,
            backgroundColor: "currentColor",
          }}
        />
      ) : null}
    </span>
  );
}

/** Box, label and optional hint on one line. */
function Option({
  theme,
  spec,
  checked,
  label,
  helper,
  boxSide = "start",
  style,
}: {
  theme: FormControlTheme;
  spec: CheckboxSpec;
  checked: boolean;
  label: string;
  helper?: string | null;
  boxSide?: "start" | "end";
  style?: CSSProperties;
}) {
  const { surface } = theme.tokens;
  const box = (
    <Box theme={theme} spec={spec} state={checked ? "on" : "off"} />
  );

  return (
    <span
      style={{
        display: "flex",
        alignItems: helper ? "flex-start" : "center",
        gap: 9,
        minWidth: 0,
        ...style,
      }}
    >
      {boxSide === "start" ? box : null}
      <span style={{ minWidth: 0, flex: 1 }}>
        <span
          style={{
            ...theme.type("paragraph"),
            display: "block",
            color: surface.heading,
          }}
        >
          {label}
        </span>
        {helper ? (
          <span
            style={{
              ...theme.type("small"),
              display: "block",
              marginTop: 1,
              color: surface.muted,
            }}
          >
            {helper}
          </span>
        ) : null}
      </span>
      {boxSide === "end" ? box : null}
    </span>
  );
}

function SelectableCard({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: CheckboxSpec;
}) {
  const { roles } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.checkbox;

  return (
    <span
      style={{
        display: "block",
        padding: `${y + 2}px ${x}px`,
        borderRadius: theme.radius(spec.radius, 14),
        border: `${Math.max(2, theme.borderWidth)}px solid ${roles.primary.base}`,
        backgroundColor: roles.primary.soft,
        boxShadow: theme.shadow("soft"),
      }}
    >
      <Option
        theme={theme}
        spec={spec}
        checked
        label={sample.label}
        helper={sample.helper}
      />
    </span>
  );
}

function RowList({
  theme,
  spec,
  tinted,
}: {
  theme: FormControlTheme;
  spec: CheckboxSpec;
  tinted: boolean;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.checkbox;

  return (
    <span
      style={{
        display: "block",
        borderRadius: theme.radius(spec.radius, 12),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        overflow: "hidden",
      }}
    >
      {sample.group.map((item, index) => {
        // First row on: enough to show both states without inventing new copy.
        const checked = index === 0;

        return (
          <Option
            key={item}
            theme={theme}
            spec={spec}
            checked={checked}
            label={item}
            boxSide={tinted ? "start" : "end"}
            style={{
              padding: `${y}px ${x}px`,
              borderTop:
                index > 0 ? `1px solid ${surface.border}` : undefined,
              backgroundColor:
                tinted && checked ? roles.primary.soft : "transparent",
            }}
          />
        );
      })}
    </span>
  );
}

function ChipSet({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: CheckboxSpec;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.checkbox;

  return (
    <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {sample.group.map((item, index) => {
        const checked = index === 0;

        return (
          <Chip
            key={item}
            style={{
              ...theme.type("small"),
              padding: `${y}px ${x + 2}px`,
              borderRadius: theme.radius(spec.radius, 999),
              border: `${theme.borderWidth}px solid ${checked ? roles.primary.base : surface.border}`,
              backgroundColor: checked ? roles.primary.soft : "transparent",
              color: checked ? roles.primary.onSoft : surface.body,
            }}
          >
            {checked ? (
              <CheckIcon
                style={{ width: 12, height: 12, color: roles.primary.base }}
              />
            ) : null}
            {item}
          </Chip>
        );
      })}
    </span>
  );
}

function Chip({
  style,
  children,
}: {
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
}

function IndeterminateGroup({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: CheckboxSpec;
}) {
  const { surface } = theme.tokens;
  const sample = FORM_SAMPLE.checkbox;
  const { gap } = theme.density(spec.density);

  return (
    <span style={{ display: "block" }}>
      <span style={{ display: "flex", alignItems: "center", gap: 9 }}>
        <Box theme={theme} spec={spec} state="mixed" />
        <span
          style={{
            ...theme.type("paragraph"),
            color: surface.heading,
            fontWeight: 600,
          }}
        >
          {sample.label}
        </span>
      </span>

      <span
        style={{
          display: "block",
          marginTop: gap,
          marginLeft: 8,
          paddingLeft: 12,
          borderLeft: `1px solid ${withAlpha(surface.border, 0.9)}`,
        }}
      >
        {sample.group.map((item, index) => (
          <Option
            key={item}
            theme={theme}
            spec={spec}
            checked={index === 0}
            label={item}
            style={{ paddingTop: index > 0 ? gap : 0 }}
          />
        ))}
      </span>
    </span>
  );
}
