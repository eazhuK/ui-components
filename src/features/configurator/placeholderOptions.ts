/**
 * Temporary stand-in for the real design option catalogue.
 *
 * Every step shows the same three neutral presets so the state, summary and
 * navigation plumbing can be exercised end to end. Replace this module with a
 * per-step catalogue when the actual design variants are built.
 */
export interface PlaceholderOption {
  id: string;
  label: string;
  hint: string;
}

export const PLACEHOLDER_OPTIONS: PlaceholderOption[] = [
  { id: "preset-a", label: "Preset A", hint: "Placeholder option slot" },
  { id: "preset-b", label: "Preset B", hint: "Placeholder option slot" },
  { id: "preset-c", label: "Preset C", hint: "Placeholder option slot" },
];

export function getOptionLabel(optionId: string | undefined): string | null {
  if (!optionId) return null;

  return (
    PLACEHOLDER_OPTIONS.find((option) => option.id === optionId)?.label ??
    optionId
  );
}
