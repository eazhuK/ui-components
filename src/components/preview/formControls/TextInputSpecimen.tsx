import {
  FieldFrame,
  FieldGlyph,
  SpecimenStage,
  ValueRow,
} from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { CheckIcon, CloseIcon, MailIcon } from "@/components/ui/icons";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import type {
  FieldAffix,
  FieldHelper,
  TextInputSpec,
} from "@/features/variants/data/formControls/textInputVariants";

/**
 * One text input variant. The chrome — box, label placement, helper line — is
 * the shared field frame; this file only decides what goes inside the box and
 * which supporting copy is shown.
 */
export function TextInputSpecimen({ spec }: { spec: TextInputSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.textInput;
  const isError = spec.helper === "error";

  return (
    <SpecimenStage theme={theme}>
      <FieldFrame
        theme={theme}
        chrome={spec}
        label={sample.label}
        helper={
          spec.helper === "error"
            ? sample.error
            : spec.helper === "hint"
              ? sample.helper
              : null
        }
        helperTone={isError ? "error" : "muted"}
      >
        <ValueRow
          theme={theme}
          value={sample.value}
          leading={leadingAffix(theme, spec.affix)}
          trailing={trailingAffix(theme, spec.affix, spec.helper)}
        />
      </FieldFrame>
    </SpecimenStage>
  );
}

function leadingAffix(theme: FormControlTheme, affix: FieldAffix = "none") {
  if (affix !== "leading-mail") return null;

  return <FieldGlyph theme={theme} icon={MailIcon} />;
}

function trailingAffix(
  theme: FormControlTheme,
  affix: FieldAffix = "none",
  helper: FieldHelper = "none",
) {
  if (affix === "trailing-valid") {
    return <FieldGlyph theme={theme} icon={CheckIcon} tone="primary" size={14} />;
  }

  // The alert glyph is the error state's second signal, so colour is never the
  // only thing carrying the message.
  if (affix === "trailing-alert" || helper === "error") {
    return <FieldGlyph theme={theme} icon={CloseIcon} tone="error" size={14} />;
  }

  return null;
}
