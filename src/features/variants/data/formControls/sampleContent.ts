/**
 * The one and only copy used by every form-control preview.
 *
 * Ten variants of a control are only comparable if they are all saying the same
 * thing, so no specimen component is allowed its own sample text: each reads its
 * entry here. Change a label once and all ten cards change together, which is
 * the whole point — the reviewer is judging design, not wording.
 */
export const FORM_SAMPLE = {
  button: {
    label: "Save changes",
    secondary: "Cancel",
    pending: "Saving…",
  },
  textInput: {
    label: "Work email",
    value: "ana.ferreira@northwind.io",
    placeholder: "name@company.com",
    helper: "We only use this for billing receipts.",
    error: "Enter your company address, not a personal one.",
  },
  textarea: {
    label: "Delivery notes",
    value:
      "Leave the crate at the loading bay and call the site manager on arrival.",
    helper: "Visible to the courier only.",
    counter: "84 / 280",
    error: "Notes must be under 280 characters.",
  },
  select: {
    label: "Billing country",
    value: "Portugal",
    placeholder: "Choose a country",
    options: ["Netherlands", "Portugal", "Spain"],
    helper: "Sets the tax rate on every invoice.",
  },
  checkbox: {
    label: "Email me weekly reports",
    helper: "Sent every Monday at 09:00.",
    group: ["Weekly reports", "Payout alerts", "Product updates"],
  },
  radio: {
    label: "Billing cycle",
    selected: "Quarterly",
    options: [
      { value: "Monthly", hint: "€49 per seat" },
      { value: "Quarterly", hint: "€44 per seat" },
      { value: "Annual", hint: "€39 per seat" },
    ],
  },
  toggle: {
    label: "Two-factor authentication",
    helper: "Required for every admin account.",
    onLabel: "On",
    offLabel: "Off",
  },
  search: {
    label: "Search accounts",
    query: "Halvorsen",
    placeholder: "Search accounts",
    scope: "All accounts",
    shortcut: "⌘K",
    results: ["Halvorsen Group", "Halvorsen Nordic AS"],
    filters: ["Enterprise", "Europe"],
  },
  dateInput: {
    label: "Invoice date",
    value: "14 Aug 2026",
    placeholder: "DD MMM YYYY",
    helper: "Payment terms run from this date.",
    rangeEnd: "28 Aug 2026",
    error: "Invoice date cannot be in the past.",
    presets: ["Today", "Last 7 days"],
    parts: { day: "14", month: "Aug", year: "2026" },
  },
  fileUpload: {
    label: "Company logo",
    prompt: "Drag a file here or browse",
    file: "logo-northwind.svg",
    size: "24 KB",
    helper: "SVG or PNG, up to 2 MB.",
    action: "Browse",
    progress: 68,
    second: "logo-northwind-dark.svg",
  },
} as const;
