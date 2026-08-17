import type { CSSProperties } from "react";
import { SpecimenStage } from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { CheckIcon, ChevronDownIcon, SpinnerIcon } from "@/components/ui/icons";
import type { ButtonSpec } from "@/features/variants/data/formControls/buttonVariants";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One button variant, drawn in the project's own palette, type, radius and
 * density. The spec decides fill, shape and which interaction the button is
 * frozen in; the label is the same on every card so the comparison is purely a
 * design one.
 */
export function ButtonSpecimen({ spec }: { spec: ButtonSpec }) {
  const theme = useFormControlTheme();

  return (
    <SpecimenStage theme={theme} align="center">
      <ButtonBody theme={theme} spec={spec} />
    </SpecimenStage>
  );
}

/** Fill, border and shadow — everything that is not layout. */
function buttonSkin(theme: FormControlTheme, spec: ButtonSpec): CSSProperties {
  const { roles, surface } = theme.tokens;
  const width = spec.heavyBorder ? 2 : theme.borderWidth;

  const skin: CSSProperties = {
    borderRadius: theme.radius(spec.radius, 999),
    border: `${width}px solid transparent`,
    // The offset shadow is cast by the ink colour, not the brand colour: that is
    // what makes the treatment read as graphic rather than as a glow.
    boxShadow: theme.shadow(
      spec.shadow ?? "none",
      spec.shadow === "offset" ? surface.heading : roles.primary.base,
    ),
  };

  switch (spec.fill) {
    case "solid":
      return {
        ...skin,
        backgroundColor: roles.primary.base,
        color: roles.primary.on,
        borderColor: spec.heavyBorder ? surface.heading : "transparent",
      };
    case "soft":
      return {
        ...skin,
        backgroundColor: roles.primary.soft,
        color: roles.primary.onSoft,
      };
    case "outline":
      return {
        ...skin,
        backgroundColor: "transparent",
        color: roles.primary.base,
        borderColor: roles.primary.base,
      };
    case "ghost":
      return { ...skin, backgroundColor: "transparent", color: roles.primary.base };
    case "gradient":
      return {
        ...skin,
        backgroundImage: `linear-gradient(100deg, ${roles.primary.base}, ${roles.accent.base})`,
        color: roles.primary.on,
      };
  }
}

function buttonType(theme: FormControlTheme, spec: ButtonSpec): CSSProperties {
  const type = theme.type("button");

  return spec.uppercase
    ? { ...type, textTransform: "uppercase", letterSpacing: "0.06em" }
    : type;
}

function ButtonBody({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: ButtonSpec;
}) {
  const { y, x } = theme.density(spec.density);
  // Buttons wear their horizontal padding wider than a field does: a label needs
  // air on either side, an input value does not.
  const padding = `${y}px ${Math.round(x * 1.7)}px`;
  const skin = buttonSkin(theme, spec);
  const type = buttonType(theme, spec);
  const glyphSize = 15;

  if (spec.pattern === "split") {
    return (
      <span
        style={{
          ...skin,
          ...type,
          display: "inline-flex",
          alignItems: "stretch",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ padding }}>{FORM_SAMPLE.button.label}</span>
        <span
          aria-hidden="true"
          style={{
            display: "grid",
            placeItems: "center",
            padding: `0 ${Math.round(x * 0.9)}px`,
            borderLeft: `1px solid ${withAlpha(String(skin.color), 0.35)}`,
          }}
        >
          <ChevronDownIcon style={{ width: 14, height: 14 }} />
        </span>
      </span>
    );
  }

  if (spec.pattern === "pending") {
    return (
      <span
        aria-busy="true"
        style={{
          ...skin,
          ...type,
          padding,
          display: "inline-flex",
          alignItems: "center",
          gap: 7,
          whiteSpace: "nowrap",
          // Locked while the request is in flight — the point of the pattern.
          opacity: 0.75,
          cursor: "progress",
        }}
      >
        <SpinnerIcon
          className="animate-spin"
          style={{ width: glyphSize, height: glyphSize }}
        />
        {FORM_SAMPLE.button.pending}
      </span>
    );
  }

  return (
    <span
      style={{
        ...skin,
        ...type,
        padding,
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        whiteSpace: "nowrap",
        textDecoration: spec.fill === "ghost" ? "none" : undefined,
      }}
    >
      {spec.pattern === "icon" ? (
        <CheckIcon style={{ width: glyphSize, height: glyphSize }} />
      ) : null}
      {FORM_SAMPLE.button.label}
    </span>
  );
}
