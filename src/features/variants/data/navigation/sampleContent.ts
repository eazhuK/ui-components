/**
 * The one and only copy used by every navigation preview.
 *
 * Ten variants of a navbar are only comparable if all ten are navigating the
 * same product, so no specimen is allowed its own labels: each reads its entry
 * here. Every item shape is uniform — an item that has no count carries an empty
 * count rather than omitting the field — so a specimen never has to branch on
 * which item it happens to be drawing.
 *
 * Labels are kept short on purpose. A variant card is narrow, and a preview that
 * truncates its own nav tells the reviewer nothing about the pattern.
 */
export const NAV_SAMPLE = {
  brand: "Northwind",
  /** Mark used where a full wordmark will not fit, e.g. an icon rail. */
  brandMark: "N",

  navbar: {
    links: [
      { label: "Overview", icon: "overview", count: "" },
      { label: "Invoices", icon: "invoices", count: "12" },
      { label: "Clients", icon: "clients", count: "" },
    ],
    activeIndex: 1,
    action: "New invoice",
    /** Second-tier links for the two-row variant. */
    utility: ["Help", "Status"],
    menu: "Menu",
    /** The panel the mega-menu variant drops open. */
    mega: {
      columns: [
        { heading: "Billing", items: ["Drafts", "Scheduled"] },
        { heading: "Insight", items: ["Ageing", "Tax"] },
      ],
    },
  },

  sidebar: {
    sections: [
      {
        heading: "Workspace",
        items: [
          { label: "Overview", icon: "overview", count: "" },
          { label: "Invoices", icon: "invoices", count: "12" },
          { label: "Clients", icon: "clients", count: "" },
        ],
      },
      {
        heading: "Insight",
        items: [
          { label: "Reports", icon: "reports", count: "3" },
          { label: "Settings", icon: "settings", count: "" },
        ],
      },
    ],
    /** Index of the active item within the first section. */
    activeIndex: 1,
    /** Children revealed under the active item by the tree variant. */
    children: ["Drafts", "Scheduled", "Sent"],
    activeChild: "Scheduled",
    account: { name: "Ana Ferreira", role: "Finance lead", initials: "AF" },
    collapse: "Collapse",
  },

  tabs: {
    items: [
      { label: "Overview", icon: "overview", count: "" },
      { label: "Invoices", icon: "invoices", count: "12" },
      { label: "Activity", icon: "reports", count: "3" },
    ],
    activeIndex: 1,
    /** Tabs that only appear once the strip runs out of room. */
    overflow: ["Files", "Settings"],
    panel: "Twelve invoices are awaiting approval.",
  },

  breadcrumb: {
    home: "Home",
    /** Ancestors, nearest last. The current page is `current`. */
    trail: ["Accounts", "Halvorsen Group"],
    current: "INV-2318",
    /** The same page as a heading, for the variant that fuses trail and title. */
    title: "Invoice INV-2318",
    /** Copy for the single-step-back mobile pattern. */
    back: "Halvorsen Group",
    /** Siblings offered by the variant whose last crumb is a switcher. */
    siblings: ["INV-2317", "INV-2319"],
  },

  pagination: {
    pages: ["1", "2", "3", "4", "5"],
    activeIndex: 2,
    page: "3",
    totalPages: "12",
    ofLabel: "Page 3 of 12",
    range: "21–40 of 480",
    pageSize: "20",
    pageSizeLabel: "Rows",
    loadMore: "Load 20 more",
    loaded: "40 of 480 loaded",
    /** How full the progress rail under "load more" is drawn, in percent. */
    loadedPercent: 8,
    loading: "Loading more results…",
    jump: "Go to",
    previous: "Previous",
    next: "Next",
    newer: "Newer",
    older: "Older",
    /** Number of dots the carousel variant draws. */
    dotCount: 5,
    dotIndex: 2,
  },

  stepper: {
    steps: [
      { label: "Account", hint: "Company details", icon: "clients" },
      { label: "Billing", hint: "Card or invoice", icon: "invoices" },
      { label: "Team", hint: "Invite people", icon: "team" },
      { label: "Review", hint: "Confirm and send", icon: "reports" },
    ],
    currentIndex: 1,
    progress: "Step 2 of 4",
    percent: 50,
    /**
     * Read out to assistive technology, because completed, current and upcoming
     * are otherwise carried by a tick and two shades of the same circle.
     */
    status: {
      done: "Completed",
      current: "Current step",
      upcoming: "Not started",
    },
    /** Shown by the variants that name the step rather than number it. */
    currentLabel: "Billing",
  },
} as const;
