import type { ReactNode } from "react";
import { ButtonSpecimen } from "@/components/preview/formControls/ButtonSpecimen";
import { CheckboxSpecimen } from "@/components/preview/formControls/CheckboxSpecimen";
import { DateInputSpecimen } from "@/components/preview/formControls/DateInputSpecimen";
import { FileUploadSpecimen } from "@/components/preview/formControls/FileUploadSpecimen";
import { RadioSpecimen } from "@/components/preview/formControls/RadioSpecimen";
import { SearchSpecimen } from "@/components/preview/formControls/SearchSpecimen";
import { SelectSpecimen } from "@/components/preview/formControls/SelectSpecimen";
import { TextInputSpecimen } from "@/components/preview/formControls/TextInputSpecimen";
import { TextareaSpecimen } from "@/components/preview/formControls/TextareaSpecimen";
import { ToggleSpecimen } from "@/components/preview/formControls/ToggleSpecimen";
import {
  BUTTON_COMPONENT_ID,
  BUTTON_VARIANTS,
} from "@/features/variants/data/formControls/buttonVariants";
import {
  CHECKBOX_COMPONENT_ID,
  CHECKBOX_VARIANTS,
} from "@/features/variants/data/formControls/checkboxVariants";
import {
  DATE_INPUT_COMPONENT_ID,
  DATE_INPUT_VARIANTS,
} from "@/features/variants/data/formControls/dateInputVariants";
import {
  FILE_UPLOAD_COMPONENT_ID,
  FILE_UPLOAD_VARIANTS,
} from "@/features/variants/data/formControls/fileUploadVariants";
import {
  RADIO_COMPONENT_ID,
  RADIO_VARIANTS,
} from "@/features/variants/data/formControls/radioVariants";
import {
  SEARCH_COMPONENT_ID,
  SEARCH_VARIANTS,
} from "@/features/variants/data/formControls/searchVariants";
import {
  SELECT_COMPONENT_ID,
  SELECT_VARIANTS,
} from "@/features/variants/data/formControls/selectVariants";
import {
  TEXT_INPUT_COMPONENT_ID,
  TEXT_INPUT_VARIANTS,
} from "@/features/variants/data/formControls/textInputVariants";
import {
  TEXTAREA_COMPONENT_ID,
  TEXTAREA_VARIANTS,
} from "@/features/variants/data/formControls/textareaVariants";
import {
  TOGGLE_COMPONENT_ID,
  TOGGLE_VARIANTS,
} from "@/features/variants/data/formControls/toggleVariants";
import {
  FORM_CONTROL_GROUP,
  type FormControlVariant,
} from "@/features/variants/data/formControls/types";
import type { ComponentVariantConfig } from "@/features/variants/variantTypes";

/**
 * The ten form-control sections, each a projection of its catalogue in `./data`
 * onto the specimen that knows how to draw it.
 *
 * No config lists an option by hand — exactly as the foundation sections work.
 * Adding, reordering or retiring a variant is a change to one data file; the
 * page, the grid, the card, the selection state and the report all follow
 * without edits.
 */

/** Turns a catalogue into a page config by pairing each spec with its renderer. */
function formControlConfig<TSpec>(
  section: Omit<ComponentVariantConfig, "variants" | "group">,
  variants: FormControlVariant<TSpec>[],
  render: (spec: TSpec) => ReactNode,
): ComponentVariantConfig {
  return {
    ...section,
    group: FORM_CONTROL_GROUP,
    variants: variants.map((variant) => ({
      id: variant.id,
      title: variant.name,
      description: variant.description,
      tags: variant.tags,
      preview: render(variant.spec),
    })),
  };
}

const BUTTON_CONFIG = formControlConfig(
  {
    id: BUTTON_COMPONENT_ID,
    title: "Button",
    description:
      "How the primary action presents itself: fill, shape, weight, and — for the split, pending and icon variants — what the button does beyond being pressed.",
    guidance:
      "Every card shows the same action, so judge emphasis and shape rather than wording. Mark each style you would accept, then promote the one you would ship.",
    commentPlaceholder:
      "e.g. keep corners soft, and never use a gradient on a destructive action.",
  },
  BUTTON_VARIANTS,
  (spec) => <ButtonSpecimen spec={spec} />,
);

const TEXT_INPUT_CONFIG = formControlConfig(
  {
    id: TEXT_INPUT_COMPONENT_ID,
    title: "Text Input",
    description:
      "The reference field: box treatment, where the label sits, and how a value, a focus ring and a failed validation each read.",
    guidance:
      "This choice propagates — the textarea, select, search and date fields all inherit the surface you pick here, so judge it as a system decision rather than a single field.",
    commentPlaceholder:
      "e.g. labels always above the field, and no floating labels on long forms.",
  },
  TEXT_INPUT_VARIANTS,
  (spec) => <TextInputSpecimen spec={spec} />,
);

const TEXTAREA_CONFIG = formControlConfig(
  {
    id: TEXTAREA_COMPONENT_ID,
    title: "Textarea",
    description:
      "Multi-line entry: the same field surfaces plus the things only long text needs — a character count, a formatting toolbar, docked actions, room to grow.",
    guidance:
      "Look at where the character count and the actions live. A textarea that matches your text input but hides its limit will still frustrate people.",
    commentPlaceholder:
      "e.g. always show the counter, and keep the resize handle available.",
  },
  TEXTAREA_VARIANTS,
  (spec) => <TextareaSpecimen spec={spec} />,
);

const SELECT_CONFIG = formControlConfig(
  {
    id: SELECT_COMPONENT_ID,
    title: "Select",
    description:
      "Choosing one of many: five treatments of the closed trigger, and five patterns that keep the options on screen instead of behind a menu.",
    guidance:
      "Decide by list length. Segmented and inline listbox stop working past a handful of options; the combobox is the only one that survives a very long list.",
    commentPlaceholder:
      "e.g. use the combobox anywhere the list runs past ten options.",
  },
  SELECT_VARIANTS,
  (spec) => <SelectSpecimen spec={spec} />,
);

const CHECKBOX_CONFIG = formControlConfig(
  {
    id: CHECKBOX_COMPONENT_ID,
    title: "Checkbox",
    description:
      "Independent on/off choices: the shape and fill of the box itself, and the bigger question of whether the row, the card or just the box is the target.",
    guidance:
      "On touch, the size of the hit target matters more than the tick. Check the group variant if your forms ever select a parent and its children together.",
    commentPlaceholder:
      "e.g. rows should be fully clickable, and never use circular checkboxes.",
  },
  CHECKBOX_VARIANTS,
  (spec) => <CheckboxSpecimen spec={spec} />,
);

const RADIO_CONFIG = formControlConfig(
  {
    id: RADIO_COMPONENT_ID,
    title: "Radio",
    description:
      "Exactly one of a set. Every card offers the same three billing cycles, from a bare marker beside a word to a priced card per option.",
    guidance:
      "Give the choice room in proportion to what it costs the user. A pricing decision deserves cards; a display preference does not.",
    commentPlaceholder:
      "e.g. cards for anything commercial, plain markers everywhere else.",
  },
  RADIO_VARIANTS,
  (spec) => <RadioSpecimen spec={spec} />,
);

const TOGGLE_CONFIG = formControlConfig(
  {
    id: TOGGLE_COMPONENT_ID,
    title: "Toggle",
    description:
      "Settings that apply the moment they are flipped. Track shape, size, and how explicitly the current state is announced.",
    guidance:
      "A toggle commits immediately, with no Save to undo it — prefer the variants where the on state is unmistakable at a glance, not just by knob position.",
    commentPlaceholder:
      "e.g. always pair the switch with a written state on security settings.",
  },
  TOGGLE_VARIANTS,
  (spec) => <ToggleSpecimen spec={spec} />,
);

const SEARCH_CONFIG = formControlConfig(
  {
    id: SEARCH_COMPONENT_ID,
    title: "Search",
    description:
      "The field people use daily. Each card shows the same query already typed, with a different thing wired to it: a button, a scope, a shortcut, live results, filters.",
    guidance:
      "Pick for how search is reached and how much it costs to run. Live suggestions are the fastest route to a known record and the most expensive to build.",
    commentPlaceholder:
      "e.g. keyboard shortcut in the field, and filters shown as removable chips.",
  },
  SEARCH_VARIANTS,
  (spec) => <SearchSpecimen spec={spec} />,
);

const DATE_INPUT_CONFIG = formControlConfig(
  {
    id: DATE_INPUT_COMPONENT_ID,
    title: "Date Input",
    description:
      "The same invoice date ten ways: the shared field surfaces applied to a date, then the entry patterns — split parts, an open calendar, a range, presets.",
    guidance:
      "Ambiguous formats are the usual failure here. Segmented parts and the calendar remove the guesswork; a plain field relies on the user knowing your format.",
    commentPlaceholder:
      "e.g. spell the month out, and always offer the calendar as well as typing.",
  },
  DATE_INPUT_VARIANTS,
  (spec) => <DateInputSpecimen spec={spec} />,
);

const FILE_UPLOAD_CONFIG = formControlConfig(
  {
    id: FILE_UPLOAD_COMPONENT_ID,
    title: "File Upload",
    description:
      "Upload is three moments — before, during and after. Each card names the same file and shows the moment its pattern is defined by.",
    guidance:
      "Check that the empty, in-progress and completed states you pick belong to the same family. Most upload designs specify the first and forget the other two.",
    commentPlaceholder:
      "e.g. dashed dropzone with a visible progress bar and a cancel control.",
  },
  FILE_UPLOAD_VARIANTS,
  (spec) => <FileUploadSpecimen spec={spec} />,
);

/** In navigation order: the order a form is usually built in. */
export const FORM_CONTROL_CONFIGS: ComponentVariantConfig[] = [
  BUTTON_CONFIG,
  TEXT_INPUT_CONFIG,
  TEXTAREA_CONFIG,
  SELECT_CONFIG,
  CHECKBOX_CONFIG,
  RADIO_CONFIG,
  TOGGLE_CONFIG,
  SEARCH_CONFIG,
  DATE_INPUT_CONFIG,
  FILE_UPLOAD_CONFIG,
];
