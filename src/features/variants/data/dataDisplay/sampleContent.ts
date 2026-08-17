import type {
  DataIconKey,
  StatusTone,
} from "@/features/variants/data/dataDisplay/types";

/**
 * The one and only copy used by every data-display preview.
 *
 * Ten treatments of a table are only comparable if all ten are showing the same
 * records, so no specimen is allowed its own data: each reads its entry here.
 * It is the same fictional product the navigation previews use — Northwind's
 * invoicing — so a reviewer moving from the sidebar page to the table page is
 * looking at one coherent application rather than two unrelated demos.
 *
 * Values are realistic but short. A variant card is narrow, and a preview that
 * truncates its own amounts tells the reviewer nothing about the pattern.
 */

export interface SampleColumn {
  key: "invoice" | "client" | "amount" | "status" | "due";
  label: string;
  /** Numeric columns are right-aligned, as they are in any real table. */
  align: "start" | "end";
  /** Roughly how much of the table's width this column should take. */
  width: number;
}

export interface SampleInvoice {
  invoice: string;
  client: string;
  /** Already formatted: currency belongs to the sample, not to the specimen. */
  amount: string;
  status: string;
  tone: StatusTone;
  due: string;
  /** Initials for the variants that put the client's avatar in the cell. */
  initials: string;
}

export interface SamplePerson {
  name: string;
  role: string;
  initials: string;
  /** Presence, for the avatar variants that show it. */
  online: boolean;
}

export interface SampleMetric {
  label: string;
  value: string;
  /** Signed and formatted, e.g. "+12.4%". */
  delta: string;
  direction: "up" | "down";
  /** Whether `direction: "up"` is good news — churn going up is not. */
  positive: boolean;
  caption: string;
  icon: DataIconKey;
  tone: StatusTone;
  /** Normalised 0–1 series for the sparkline and bar variants. */
  series: number[];
  /** Progress toward the stated target, 0–100. */
  percent: number;
  target: string;
}

export interface SampleEmptyState {
  title: string;
  body: string;
  icon: DataIconKey;
  primaryAction: string;
  secondaryAction: string;
}

export const DATA_SAMPLE = {
  /** Reused wherever a preview needs to name the product. */
  product: "Northwind",

  table: {
    caption: "Open invoices",
    columns: [
      { key: "invoice", label: "Invoice", align: "start", width: 30 },
      { key: "client", label: "Client", align: "start", width: 42 },
      { key: "amount", label: "Amount", align: "end", width: 28 },
    ] as SampleColumn[],
    /**
     * Five records: the compact variants show all five, the roomier ones show
     * three, so every card stays the same height in the grid.
     */
    rows: [
      {
        invoice: "INV-2318",
        client: "Halvorsen Group",
        amount: "£4,820.00",
        status: "Paid",
        tone: "success",
        due: "12 Mar",
        initials: "HG",
      },
      {
        invoice: "INV-2317",
        client: "Ridgeline Media",
        amount: "£1,240.50",
        status: "Pending",
        tone: "warning",
        due: "19 Mar",
        initials: "RM",
      },
      {
        invoice: "INV-2316",
        client: "Beacon Labs",
        amount: "£960.00",
        status: "Overdue",
        tone: "error",
        due: "02 Mar",
        initials: "BL",
      },
      {
        invoice: "INV-2315",
        client: "Ashcroft & Vale",
        amount: "£12,400.00",
        status: "Paid",
        tone: "success",
        due: "28 Feb",
        initials: "AV",
      },
      {
        invoice: "INV-2314",
        client: "Tessellate",
        amount: "£380.00",
        status: "Draft",
        tone: "neutral",
        due: "—",
        initials: "TS",
      },
    ] as SampleInvoice[],
    /** Row the selectable and hover variants show as the current one. */
    activeIndex: 1,
    /** Column the sortable variants are sorted by, and in which direction. */
    sortColumn: "amount" as SampleColumn["key"],
    sortDirection: "desc" as "asc" | "desc",
    search: "Search invoices",
    filters: ["Status: Open", "Last 30 days"],
    addFilter: "Add filter",
    columnsButton: "Columns",
    exportButton: "Export",
    selectedCount: "1 selected",
    bulkAction: "Send reminder",
    total: "480 invoices",
    range: "1–5 of 480",
    rowsPerPage: "Rows 20",
    actions: { edit: "Edit", remove: "Void", more: "More" },
    /** Trailing link the "row actions" variant uses instead of icon buttons. */
    actionLink: "View",
  },

  card: {
    eyebrow: "Invoice",
    title: "Halvorsen Group",
    subtitle: "INV-2318 · Due 12 March",
    body: "Retainer for March, including the two change requests approved on the 8th.",
    amount: "£4,820.00",
    status: "Paid",
    statusTone: "success" as StatusTone,
    meta: "Updated 4 minutes ago",
    primaryAction: "Open invoice",
    secondaryAction: "Download",
    owner: { name: "Ana Ferreira", role: "Finance lead", initials: "AF" },
  },

  list: {
    heading: "Recent activity",
    groups: ["Today", "Earlier this week"],
    items: [
      {
        title: "Halvorsen Group",
        secondary: "INV-2318 · Paid in full",
        value: "£4,820.00",
        status: "Paid",
        tone: "success" as StatusTone,
        initials: "HG",
        icon: "invoices" as DataIconKey,
        checked: true,
      },
      {
        title: "Ridgeline Media",
        secondary: "INV-2317 · Awaiting approval",
        value: "£1,240.50",
        status: "Pending",
        tone: "warning" as StatusTone,
        initials: "RM",
        icon: "clients" as DataIconKey,
        checked: false,
      },
      {
        title: "Beacon Labs",
        secondary: "INV-2316 · 9 days overdue",
        value: "£960.00",
        status: "Overdue",
        tone: "error" as StatusTone,
        initials: "BL",
        icon: "alert" as DataIconKey,
        checked: false,
      },
    ],
    /** Row the hover and selection variants present as current. */
    activeIndex: 0,
    /** Second group's single row, for the grouped variant. */
    trailing: {
      title: "Ashcroft & Vale",
      secondary: "INV-2315 · Paid in full",
      value: "£12,400.00",
      status: "Paid",
      tone: "success" as StatusTone,
      initials: "AV",
      icon: "invoices" as DataIconKey,
      checked: false,
    },
    action: "Open",
  },

  badge: {
    /**
     * The whole status set in one card, because a badge style is only judged by
     * whether all of its tones stay legible — a green "Paid" that works and an
     * amber "Pending" that does not is a failed choice, not a partial one.
     */
    statuses: [
      { label: "Paid", tone: "success" as StatusTone },
      { label: "Pending", tone: "warning" as StatusTone },
      { label: "Overdue", tone: "error" as StatusTone },
      { label: "Draft", tone: "neutral" as StatusTone },
    ],
    /** Shown by the count variant: a badge that carries a number, not a state. */
    counts: [
      { label: "Unpaid", value: "12", tone: "primary" as StatusTone },
      { label: "Overdue", value: "4", tone: "error" as StatusTone },
    ],
    /** Shown by the removable-chip variant. */
    chips: [
      { label: "Status: Open", tone: "primary" as StatusTone },
      { label: "Last 30 days", tone: "neutral" as StatusTone },
    ],
    /** Shown by the "new" pill on the icon variant. */
    highlight: { label: "New", tone: "information" as StatusTone },
  },

  avatar: {
    people: [
      { name: "Ana Ferreira", role: "Finance lead", initials: "AF", online: true },
      { name: "Dev Patel", role: "Accounts", initials: "DP", online: false },
      { name: "Mei Lin", role: "Controller", initials: "ML", online: true },
      { name: "Tom Okafor", role: "Analyst", initials: "TO", online: false },
    ] as SamplePerson[],
    /** How many more people the stacked variant hides behind its overflow chip. */
    overflow: "+3",
    /** Sizes the scale variant draws, in px at preview scale. */
    sizeScale: [18, 24, 32, 40],
    statusLabels: { online: "Online", away: "Away" },
    fallbackLabel: "No photo",
  },

  emptyState: {
    /** The plain "there is nothing yet" case. */
    noData: {
      title: "No invoices yet",
      body: "Invoices you raise for this client will appear here.",
      icon: "inbox",
      primaryAction: "New invoice",
      secondaryAction: "Import from CSV",
    } as SampleEmptyState,
    /** A filter or search that matched nothing — recoverable, so say how. */
    noResults: {
      title: "No invoices match those filters",
      body: "Nothing matched “Halvorsen” in the last 30 days.",
      icon: "search",
      primaryAction: "Clear filters",
      secondaryAction: "Search all time",
    } as SampleEmptyState,
    error: {
      title: "Couldn’t load invoices",
      body: "The billing service didn’t respond. Nothing has been lost.",
      icon: "alert",
      primaryAction: "Try again",
      secondaryAction: "Contact support",
    } as SampleEmptyState,
    locked: {
      title: "You don’t have access to billing",
      body: "Ask a workspace admin to grant the Finance role.",
      icon: "lock",
      primaryAction: "Request access",
      secondaryAction: "Learn more",
    } as SampleEmptyState,
    dropzone: {
      title: "Drop a CSV to import",
      body: "Or browse for a file — up to 5 MB.",
      icon: "upload",
      primaryAction: "Browse files",
      secondaryAction: "Download template",
    } as SampleEmptyState,
    /** First-run guidance: an empty screen is the best place to teach the product. */
    onboarding: {
      title: "Set up billing",
      body: "Three steps and you can raise your first invoice.",
      icon: "plus",
      primaryAction: "Start setup",
      secondaryAction: "Skip for now",
    } as SampleEmptyState,
    steps: ["Add your company details", "Connect a payment method", "Invite your team"],
    /** Row the compact in-table variant sits inside. */
    inline: "No invoices in this period.",
  },

  metric: {
    primary: {
      label: "Outstanding",
      value: "£48.2k",
      delta: "+12.4%",
      direction: "up",
      positive: true,
      caption: "vs. £42.9k last month",
      icon: "revenue",
      tone: "success",
      series: [0.32, 0.4, 0.36, 0.55, 0.48, 0.68, 0.62, 0.84],
      percent: 68,
      target: "68% of £70k target",
    } as SampleMetric,
    /** Second and third metrics, for the KPI-row and grouped variants. */
    secondary: [
      {
        label: "Paid this month",
        value: "£31.6k",
        delta: "+4.1%",
        direction: "up",
        positive: true,
        caption: "18 invoices settled",
        icon: "invoices",
        tone: "primary",
        series: [0.28, 0.35, 0.3, 0.42, 0.5, 0.46, 0.58, 0.64],
        percent: 54,
        target: "54% of £58k target",
      },
      {
        label: "Overdue",
        value: "£6.4k",
        delta: "−3.2%",
        direction: "down",
        positive: true,
        caption: "4 invoices past due",
        icon: "alert",
        tone: "error",
        series: [0.72, 0.66, 0.7, 0.58, 0.52, 0.48, 0.4, 0.35],
        percent: 22,
        target: "Under the £8k ceiling",
      },
    ] as SampleMetric[],
    period: "Last 30 days",
    footnote: "Recalculated hourly",
    /** Labels under the bar variant's columns. */
    barLabels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
    gaugeCaption: "of £70k target",
  },
} as const;
