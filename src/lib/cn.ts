type ClassValue = string | false | null | undefined;

/**
 * Minimal class name joiner. Conflicting utilities are not merged, so pass the
 * caller-supplied `className` last where overrides should win.
 */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
