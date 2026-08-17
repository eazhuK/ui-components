import type {
  DensityToken,
  FieldLabel,
  FieldState,
  FieldSurface,
  FormControlVariant,
  RadiusToken,
} from "@/features/variants/data/formControls/types";

/**
 * File upload catalogue.
 *
 * Upload is really three moments — before, during and after — and no single
 * variant can show all three. Each entry here picks the moment its pattern is
 * defined by, and every one of them names the same file.
 */

export const FILE_UPLOAD_COMPONENT_ID = "file-upload";

export type UploadPattern =
  /** A large drop target, before anything is chosen. */
  | "dropzone"
  /** Field-shaped, with a browse control fused to the trailing edge. */
  | "field"
  /** A plain button with the chosen filename beside it. */
  | "button-row"
  /** The chosen file as a removable row. */
  | "attached-file"
  /** Mid-upload, with a progress bar and a cancel control. */
  | "progress"
  /** The uploaded image previewed as a thumbnail beside its details. */
  | "thumbnail"
  /** A circular target, for avatars and logos. */
  | "avatar"
  /** Several files stacked as a list. */
  | "list";

export interface FileUploadSpec {
  pattern: UploadPattern;
  surface: FieldSurface;
  label: FieldLabel;
  radius?: RadiusToken;
  density?: DensityToken;
  state?: FieldState;
  /** Shows the accepted-formats line under the control. */
  helper?: boolean;
}

export const FILE_UPLOAD_VARIANTS: FormControlVariant<FileUploadSpec>[] = [
  {
    id: "dashed-dropzone",
    name: "Dashed Dropzone",
    description:
      "A dashed rectangle inviting a drag, with browse as the fallback. The convention almost every user recognises.",
    tags: ["default", "drag and drop"],
    spec: {
      pattern: "dropzone",
      surface: "dashed",
      label: "above",
      helper: true,
    },
  },
  {
    id: "solid-dropzone",
    name: "Solid Dropzone",
    description:
      "The same target drawn with a solid border, so it sits quietly alongside ordinary fields instead of interrupting them.",
    tags: ["calm", "consistent"],
    spec: {
      pattern: "dropzone",
      surface: "outline",
      label: "above",
      helper: true,
    },
  },
  {
    id: "drag-active",
    name: "Drag-active Tint",
    description:
      "The moment a file is held over the target: the whole zone washes with the primary colour and the border sharpens.",
    tags: ["interaction", "feedback"],
    spec: {
      pattern: "dropzone",
      surface: "soft",
      label: "above",
      state: "focused",
      helper: true,
    },
  },
  {
    id: "field-browse",
    name: "Field with Browse",
    description:
      "Input-shaped with a browse control on the trailing edge. Lines up with the rest of the form and never drags a page.",
    tags: ["form aligned", "compact"],
    spec: {
      pattern: "field",
      surface: "outline",
      label: "above",
      helper: true,
    },
  },
  {
    id: "button-row",
    name: "Button and Filename",
    description:
      "Just a button with the chosen filename beside it. The lightest possible upload, and the least discoverable for drag.",
    tags: ["minimal", "low chrome"],
    spec: { pattern: "button-row", surface: "outline", label: "above" },
  },
  {
    id: "attached-file",
    name: "Attached File Row",
    description:
      "The chosen file as a bordered row with its size and a remove control. What every upload eventually turns into.",
    tags: ["post-upload", "removable"],
    spec: { pattern: "attached-file", surface: "outline", label: "above" },
  },
  {
    id: "progress",
    name: "Upload in Progress",
    description:
      "Mid-flight: a determinate bar, the percentage and a cancel. The state most upload designs forget to specify.",
    tags: ["interaction", "async"],
    spec: { pattern: "progress", surface: "outline", label: "above" },
  },
  {
    id: "thumbnail",
    name: "Thumbnail Preview",
    description:
      "The image itself beside its filename, so the user can see they picked the right one. Only works for visual files.",
    tags: ["images", "confirmation"],
    spec: { pattern: "thumbnail", surface: "outline", label: "above" },
  },
  {
    id: "avatar",
    name: "Circular Avatar",
    description:
      "A round target that doubles as the preview. Right for a logo or a profile picture, wrong for anything else.",
    tags: ["profile", "single image"],
    spec: {
      pattern: "avatar",
      surface: "dashed",
      label: "above",
      helper: true,
    },
  },
  {
    id: "list",
    name: "Multi-file List",
    description:
      "Several files stacked with their own states and removes. Necessary the moment more than one file is allowed.",
    tags: ["multiple", "batch"],
    spec: {
      pattern: "list",
      surface: "outline",
      label: "above",
      density: "compact",
    },
  },
];
