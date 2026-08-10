/** Stable-enough client id. No backend, so ids only need to be unique in-session. */
export function createId(prefix = "cfg"): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);

  return `${prefix}_${random}`;
}
