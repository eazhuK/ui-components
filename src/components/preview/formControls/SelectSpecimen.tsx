import {
  FieldFrame,
  FieldGlyph,
  SpecimenStage,
  ValueRow,
  fieldPadding,
} from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import {
  CheckIcon,
  ChevronDownIcon,
  SearchIcon,
  SparkIcon,
} from "@/components/ui/icons";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import type { SelectSpec } from "@/features/variants/data/formControls/selectVariants";
import { withAlpha } from "@/lib/color";

/**
 * One select variant. The trigger is the shared field box; the patterns that
 * abandon the dropdown — segmented, listbox — render the option set instead and
 * borrow only the frame's label and helper line.
 */
export function SelectSpecimen({ spec }: { spec: SelectSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.select;

  if (spec.pattern === "segmented") {
    return (
      <SpecimenStage theme={theme}>
        <FieldFrame
          theme={theme}
          chrome={spec}
          label={sample.label}
          helper={sample.helper}
          boxStyle={{ padding: 0, overflow: "hidden", display: "flex" }}
        >
          {sample.options.map((option) => (
            <Segment
              key={option}
              theme={theme}
              spec={spec}
              option={option}
              selected={option === sample.value}
            />
          ))}
        </FieldFrame>
      </SpecimenStage>
    );
  }

  if (spec.pattern === "listbox") {
    return (
      <SpecimenStage theme={theme}>
        <FieldFrame
          theme={theme}
          chrome={spec}
          label={sample.label}
          boxStyle={{ padding: 0, overflow: "hidden" }}
        >
          {sample.options.map((option, index) => (
            <OptionRow
              key={option}
              theme={theme}
              spec={spec}
              option={option}
              selected={option === sample.value}
              divided={index > 0}
            />
          ))}
        </FieldFrame>
      </SpecimenStage>
    );
  }

  return (
    <SpecimenStage theme={theme}>
      <FieldFrame
        theme={theme}
        chrome={spec}
        label={sample.label}
        helper={spec.helper === "hint" ? sample.helper : null}
      >
        {spec.pattern === "combobox" ? (
          <ValueRow
            theme={theme}
            value={sample.value}
            leading={<FieldGlyph theme={theme} icon={SearchIcon} size={14} />}
            trailing={<Caret theme={theme} />}
          />
        ) : (
          <ValueRow
            theme={theme}
            value={sample.value}
            leading={
              spec.leadingIcon ? (
                <FieldGlyph theme={theme} icon={SparkIcon} tone="primary" />
              ) : null
            }
            trailing={<Caret theme={theme} />}
          />
        )}
      </FieldFrame>

      {spec.pattern === "open-menu" || spec.pattern === "combobox" ? (
        <Menu theme={theme} spec={spec} />
      ) : null}
    </SpecimenStage>
  );
}

function Caret({ theme }: { theme: FormControlTheme }) {
  return <FieldGlyph theme={theme} icon={ChevronDownIcon} size={15} />;
}

/**
 * The floating option list. It is drawn under the trigger rather than over it —
 * an absolutely positioned overlay would be clipped by the preview frame, and
 * the thing being judged is the list's styling, not its z-index.
 */
function Menu({ theme, spec }: { theme: FormControlTheme; spec: SelectSpec }) {
  const { surface } = theme.tokens;
  const sample = FORM_SAMPLE.select;
  // A combobox has already been typed into, so it only offers what still matches.
  const options =
    spec.pattern === "combobox"
      ? sample.options.filter((option) => option === sample.value)
      : sample.options;

  return (
    <div
      style={{
        marginTop: 5,
        borderRadius: theme.radius(spec.radius, 12),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        backgroundColor: surface.surface,
        boxShadow: theme.shadow("raised"),
        overflow: "hidden",
      }}
    >
      {spec.pattern === "combobox" ? (
        <p
          style={{
            ...theme.type("small"),
            margin: 0,
            padding: "4px 10px",
            color: surface.muted,
            borderBottom: `1px solid ${surface.border}`,
          }}
        >
          1 of {sample.options.length} matches
        </p>
      ) : null}

      {options.map((option, index) => (
        <OptionRow
          key={option}
          theme={theme}
          spec={spec}
          option={option}
          selected={option === sample.value}
          divided={index > 0}
        />
      ))}
    </div>
  );
}

function OptionRow({
  theme,
  spec,
  option,
  selected,
  divided,
}: {
  theme: FormControlTheme;
  spec: SelectSpec;
  option: string;
  selected: boolean;
  divided: boolean;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: `${Math.max(4, y - 2)}px ${x}px`,
        backgroundColor: selected ? roles.primary.soft : "transparent",
        borderTop: divided ? `1px solid ${surface.border}` : undefined,
      }}
    >
      <span
        style={{
          ...theme.type("paragraph"),
          flex: 1,
          minWidth: 0,
          color: selected ? roles.primary.onSoft : surface.body,
          fontWeight: selected ? 600 : undefined,
        }}
      >
        {option}
      </span>
      {selected ? (
        <CheckIcon
          style={{ width: 14, height: 14, color: roles.primary.base }}
        />
      ) : null}
    </div>
  );
}

function Segment({
  theme,
  spec,
  option,
  selected,
}: {
  theme: FormControlTheme;
  spec: SelectSpec;
  option: string;
  selected: boolean;
}) {
  const { roles, surface } = theme.tokens;

  return (
    <span
      style={{
        ...fieldPadding(theme, spec),
        ...theme.type("button", 0.95),
        flex: 1,
        textAlign: "center",
        backgroundColor: selected ? roles.primary.base : "transparent",
        color: selected ? roles.primary.on : surface.muted,
        // Dividers between the unselected segments only, so the active pill is
        // never boxed in on one side and open on the other.
        boxShadow: selected
          ? undefined
          : `inset 1px 0 0 0 ${withAlpha(surface.border, 0.9)}`,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      }}
    >
      {option}
    </span>
  );
}
