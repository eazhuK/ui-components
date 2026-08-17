import type { CSSProperties } from "react";
import { SpecimenStage } from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { CheckIcon } from "@/components/ui/icons";
import type { RadioSpec } from "@/features/variants/data/formControls/radioVariants";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One radio variant. `Marker` draws the selection dot; the pattern decides
 * whether that marker sits beside a word, inside a card, or is replaced
 * altogether by the option's own highlight.
 */
export function RadioSpecimen({ spec }: { spec: RadioSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.radio;

  return (
    <SpecimenStage theme={theme}>
      <span
        style={{
          ...theme.type("label"),
          display: "block",
          marginBottom: theme.density(spec.density).gap,
          color: theme.tokens.surface.body,
        }}
      >
        {sample.label}
      </span>

      <Options theme={theme} spec={spec} />
    </SpecimenStage>
  );
}

function Options({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: RadioSpec;
}) {
  switch (spec.pattern) {
    case "segmented":
      return <Segmented theme={theme} spec={spec} />;
    case "chip":
      return <Chips theme={theme} spec={spec} />;
    case "tile":
      return <Tiles theme={theme} spec={spec} />;
    case "card":
      return <Cards theme={theme} spec={spec} bordered />;
    case "description":
      return <Cards theme={theme} spec={spec} bordered={false} />;
    case "list-row":
      return <Rows theme={theme} spec={spec} />;
    case "stack":
      return <Stack theme={theme} spec={spec} />;
  }
}

/** The selection marker, in whichever of the four styles the variant asks for. */
function Marker({
  theme,
  spec,
  selected,
}: {
  theme: FormControlTheme;
  spec: RadioSpec;
  selected: boolean;
}) {
  const { roles, surface } = theme.tokens;
  const size = 16;
  const line = selected ? roles.primary.base : surface.muted;

  if (spec.mark === "check") {
    return (
      <span
        style={{
          width: size,
          height: size,
          flexShrink: 0,
          borderRadius: 999,
          border: `${theme.borderWidth}px solid ${line}`,
          backgroundColor: selected ? roles.primary.base : "transparent",
          display: "grid",
          placeItems: "center",
          color: roles.primary.on,
        }}
      >
        {selected ? (
          <CheckIcon style={{ width: size - 6, height: size - 6 }} />
        ) : null}
      </span>
    );
  }

  const ringWidth = spec.mark === "ring" && selected ? 5 : theme.borderWidth;

  return (
    <span
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 999,
        border: `${ringWidth}px solid ${line}`,
        backgroundColor:
          selected && spec.mark === "filled" ? roles.primary.base : "transparent",
        display: "grid",
        placeItems: "center",
      }}
    >
      {selected && spec.mark !== "ring" ? (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: 999,
            backgroundColor:
              spec.mark === "filled" ? roles.primary.on : roles.primary.base,
          }}
        />
      ) : null}
    </span>
  );
}

function OptionLabel({
  theme,
  label,
  hint,
  selected,
}: {
  theme: FormControlTheme;
  label: string;
  hint?: string | null;
  selected: boolean;
}) {
  const { surface } = theme.tokens;

  return (
    <span style={{ minWidth: 0, flex: 1 }}>
      <span
        style={{
          ...theme.type("paragraph"),
          display: "block",
          color: surface.heading,
          fontWeight: selected ? 600 : undefined,
        }}
      >
        {label}
      </span>
      {hint ? (
        <span
          style={{
            ...theme.type("small"),
            display: "block",
            marginTop: 1,
            color: surface.muted,
          }}
        >
          {hint}
        </span>
      ) : null}
    </span>
  );
}

function Stack({ theme, spec }: { theme: FormControlTheme; spec: RadioSpec }) {
  const sample = FORM_SAMPLE.radio;
  const { gap } = theme.density(spec.density);

  return (
    <span style={{ display: "flex", flexDirection: "column", gap }}>
      {sample.options.map((option) => (
        <span
          key={option.value}
          style={{ display: "flex", alignItems: "center", gap: 9 }}
        >
          <Marker
            theme={theme}
            spec={spec}
            selected={option.value === sample.selected}
          />
          <OptionLabel
            theme={theme}
            label={option.value}
            hint={spec.showHints ? option.hint : null}
            selected={option.value === sample.selected}
          />
        </span>
      ))}
    </span>
  );
}

function Rows({ theme, spec }: { theme: FormControlTheme; spec: RadioSpec }) {
  const { surface } = theme.tokens;
  const sample = FORM_SAMPLE.radio;
  const { y, x } = theme.density(spec.density);

  return (
    <span
      style={{
        display: "block",
        borderRadius: theme.radius(spec.radius, 12),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        overflow: "hidden",
      }}
    >
      {sample.options.map((option, index) => (
        <span
          key={option.value}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: `${y}px ${x}px`,
            borderTop: index > 0 ? `1px solid ${surface.border}` : undefined,
          }}
        >
          <OptionLabel
            theme={theme}
            label={option.value}
            hint={spec.showHints ? option.hint : null}
            selected={option.value === sample.selected}
          />
          <Marker
            theme={theme}
            spec={spec}
            selected={option.value === sample.selected}
          />
        </span>
      ))}
    </span>
  );
}

function Cards({
  theme,
  spec,
  bordered,
}: {
  theme: FormControlTheme;
  spec: RadioSpec;
  /** `false` swaps the full outline for a coloured left edge on the selection. */
  bordered: boolean;
}) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.radio;
  const { y, x, gap } = theme.density(spec.density);

  return (
    <span style={{ display: "flex", flexDirection: "column", gap }}>
      {sample.options.map((option) => {
        const selected = option.value === sample.selected;

        const style: CSSProperties = {
          display: "flex",
          alignItems: "center",
          gap: 9,
          padding: `${y}px ${x}px`,
          borderRadius: theme.radius(spec.radius, 12),
          backgroundColor: selected ? roles.primary.soft : "transparent",
        };

        return (
          <span
            key={option.value}
            style={
              bordered
                ? {
                    ...style,
                    border: `${selected ? 2 : theme.borderWidth}px solid ${selected ? roles.primary.base : surface.border}`,
                  }
                : {
                    ...style,
                    borderLeft: `3px solid ${selected ? roles.primary.base : surface.border}`,
                  }
            }
          >
            <Marker theme={theme} spec={spec} selected={selected} />
            <OptionLabel
              theme={theme}
              label={option.value}
              hint={spec.showHints ? option.hint : null}
              selected={selected}
            />
          </span>
        );
      })}
    </span>
  );
}

function Segmented({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: RadioSpec;
}) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.radio;
  const { y, x } = theme.density(spec.density);

  return (
    <span
      style={{
        display: "flex",
        borderRadius: theme.radius(spec.radius, 999),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        overflow: "hidden",
      }}
    >
      {sample.options.map((option, index) => {
        const selected = option.value === sample.selected;

        return (
          <span
            key={option.value}
            style={{
              ...theme.type("button", 0.95),
              flex: 1,
              textAlign: "center",
              padding: `${y}px ${x}px`,
              backgroundColor: selected ? roles.primary.base : "transparent",
              color: selected ? roles.primary.on : surface.muted,
              boxShadow:
                index > 0 && !selected
                  ? `inset 1px 0 0 0 ${withAlpha(surface.border, 0.9)}`
                  : undefined,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {option.value}
          </span>
        );
      })}
    </span>
  );
}

function Chips({ theme, spec }: { theme: FormControlTheme; spec: RadioSpec }) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.radio;
  const { y, x } = theme.density(spec.density);

  return (
    <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {sample.options.map((option) => {
        const selected = option.value === sample.selected;

        return (
          <span
            key={option.value}
            style={{
              ...theme.type("small"),
              padding: `${y}px ${x + 2}px`,
              borderRadius: theme.radius(spec.radius, 999),
              border: `${theme.borderWidth}px solid ${selected ? roles.primary.base : surface.border}`,
              backgroundColor: selected ? roles.primary.base : "transparent",
              color: selected ? roles.primary.on : surface.body,
              whiteSpace: "nowrap",
            }}
          >
            {option.value}
          </span>
        );
      })}
    </span>
  );
}

function Tiles({ theme, spec }: { theme: FormControlTheme; spec: RadioSpec }) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.radio;
  const { y } = theme.density(spec.density);

  return (
    <span
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${sample.options.length}, minmax(0, 1fr))`,
        gap: 6,
      }}
    >
      {sample.options.map((option) => {
        const selected = option.value === sample.selected;

        return (
          <span
            key={option.value}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: `${y + 2}px 4px`,
              textAlign: "center",
              borderRadius: theme.radius(spec.radius, 12),
              border: `${selected ? 2 : theme.borderWidth}px solid ${selected ? roles.primary.base : surface.border}`,
              backgroundColor: selected ? roles.primary.soft : "transparent",
            }}
          >
            <Marker theme={theme} spec={spec} selected={selected} />
            <span
              style={{
                ...theme.type("small"),
                color: surface.heading,
                fontWeight: selected ? 600 : undefined,
              }}
            >
              {option.value}
            </span>
            {spec.showHints ? (
              <span
                style={{
                  ...theme.type("small", 0.9),
                  color: surface.muted,
                  whiteSpace: "nowrap",
                }}
              >
                {option.hint}
              </span>
            ) : null}
          </span>
        );
      })}
    </span>
  );
}
