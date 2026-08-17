/**
 * The one and only copy used by every feedback and overlay preview.
 *
 * Ten variants of a modal are only comparable if all ten are saying the same
 * thing about the same invoice, so no specimen is allowed its own sample text:
 * each reads its entry here. It is the same fictional product the navigation
 * and form-control previews use — Northwind, its invoices and its clients — so
 * a reviewer moving between sections is always looking at one system.
 *
 * Copy is kept short on purpose. A variant card is narrow, and a preview that
 * truncates its own message tells the reviewer nothing about the pattern.
 */
export const FEEDBACK_SAMPLE = {
  alert: {
    title: "Card expires in 12 days",
    body: "The card ending 4417 will not cover the next billing run. Update it to avoid a failed payment.",
    /** One-liner for the variants with no room for a title. */
    short: "The card ending 4417 expires on 30 September.",
    primary: "Update card",
    secondary: "Remind me later",
    dismiss: "Dismiss",
    /** Read out where the status is otherwise carried by colour alone. */
    status: "Warning",
  },

  toast: {
    title: "Invoice sent",
    body: "INV-2318 went to Halvorsen Group.",
    /** Single line for the toasts that do not split title from body. */
    line: "Invoice INV-2318 sent to Halvorsen Group.",
    action: "Undo",
    dismiss: "Close",
    /** The queue behind the front toast, newest first, for the stacked variant. */
    stack: ["Draft saved", "2 clients imported"],
    /** How much of the auto-dismiss timer is left, in percent. */
    timerPercent: 62,
  },

  modal: {
    title: "Send invoice INV-2318?",
    subtitle: "Halvorsen Group · €4,280.00",
    body: "The invoice will be emailed to accounts@halvorsen.no and marked as sent. You can void it for 24 hours afterwards.",
    confirm: "Send invoice",
    cancel: "Cancel",
    tertiary: "Preview",
    close: "Close",
    /** The same decision phrased as a destructive one. */
    destructiveTitle: "Delete invoice INV-2318?",
    destructiveBody: "This removes the invoice and its payment history. It cannot be undone.",
    destructiveConfirm: "Delete invoice",
    /** Summary rail shown by the two-column variant. */
    summary: [
      { label: "Due", value: "14 Oct" },
      { label: "Terms", value: "Net 30" },
      { label: "Tax", value: "€680.00" },
    ],
    /** Grabber hint on the sheet variants. */
    sheetHint: "Swipe down to dismiss",
  },

  drawer: {
    title: "Invoice INV-2318",
    subtitle: "Halvorsen Group",
    body: "Edit the line items and terms, then save to update the draft.",
    fields: [
      { label: "Reference", value: "INV-2318" },
      { label: "Due date", value: "14 October 2025" },
      { label: "Terms", value: "Net 30" },
    ],
    /** Destinations shown by the navigation drawer variant. */
    nav: [
      { label: "Overview", icon: "overview" },
      { label: "Invoices", icon: "invoices" },
      { label: "Clients", icon: "clients" },
      { label: "Reports", icon: "reports" },
    ],
    navActiveIndex: 1,
    save: "Save changes",
    cancel: "Cancel",
    close: "Close",
  },

  tooltip: {
    /** The control the tip is attached to, so placement is judgeable. */
    trigger: "Net terms",
    text: "Days the client has to pay after the invoice date.",
    title: "Payment terms",
    /** Longer copy for the variants that wrap. */
    long: "Days the client has to pay after the invoice date. Overdue reminders start the morning after.",
    shortcut: "⌘K",
    error: "Enter a whole number between 1 and 90.",
  },

  accordion: {
    items: [
      {
        question: "When does an invoice go overdue?",
        hint: "Billing",
        answer:
          "At 00:00 on the day after its due date, in the client's own time zone.",
      },
      {
        question: "Can I edit a sent invoice?",
        hint: "Editing",
        answer:
          "Only within 24 hours, and only the notes and the due date.",
      },
      {
        question: "Who receives the reminders?",
        hint: "Contacts",
        answer:
          "Every billing contact on the account, unless reminders are muted.",
      },
    ],
    /** The item drawn open in every preview, so all ten show the same state. */
    openIndex: 0,
  },

  loading: {
    label: "Loading invoices…",
    hint: "This usually takes a few seconds.",
    /** In-place label for a control that is busy. */
    button: "Saving…",
    /** Copy for the determinate variants. */
    detail: "326 of 480 records",
    percent: 68,
  },

  progress: {
    label: "Importing invoices",
    detail: "326 of 480 records",
    percent: 68,
    valueLabel: "68%",
    /** Number of blocks the segmented variant draws. */
    segments: 5,
    /** Milestones for the step variant, with how many are done. */
    steps: ["Upload", "Match", "Review", "Post"],
    stepsDone: 2,
    /** Slices for the stacked variant. Must total 100. */
    stacked: [
      { label: "Posted", tone: "success", percent: 54 },
      { label: "Pending", tone: "warning", percent: 14 },
      { label: "Failed", tone: "error", percent: 6 },
    ],
    /** Where the meter's limit sits, in percent. */
    threshold: 80,
    thresholdLabel: "Plan limit",
  },
} as const;
