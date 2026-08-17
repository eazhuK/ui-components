# UI Design Preference Configurator

Frontend architecture for a guided design-preference configurator. React + Vite +
TypeScript + Tailwind CSS v4. No backend, no database, no auth, no API — all state
lives in memory for the session.

```bash
npm install
npm run dev        # dev server
npm run build      # typecheck + production build
npm run typecheck  # types only
```

## Routes

| Path                  | Page              | Notes                                        |
| --------------------- | ----------------- | -------------------------------------------- |
| `/`                   | Dashboard         | Current draft and saved project snapshots    |
| `/configurations/new` | New Configuration | Project details form, creates the draft      |
| `/wizard`             | Design Wizard     | Redirects to the first step                  |
| `/wizard/:stepId`     | Wizard step       | One screen per entry in the step registry    |
| `/review`             | Review            | Confirm answers, generate the report         |
| `/report`             | Final Report      | Read-only summary, JSON export               |
| `*`                   | Not found         |                                              |

`/wizard`, `/review` and `/report` sit behind `RequireDraft` — without a
configuration in progress they redirect to `/configurations/new`.

## Folder structure

```
src/
├── app/                  routing layer
│   ├── router.tsx        route tree (breadcrumb labels live in `handle`)
│   ├── routes.ts         URL constants — never hand-write paths
│   └── guards.tsx        RequireDraft
├── layouts/
│   ├── AppShell.tsx      global chrome + single scroll container
│   └── WizardLayout.tsx  progress / step nav / content / summary / bottom nav
├── components/
│   ├── layout/           Sidebar, Topbar, PageContainer, nav config
│   ├── wizard/           WizardProgress, WizardStepNav, WizardSummary, WizardFooterNav
│   └── ui/               Button, Card, Badge, PageHeader, EmptyState, icons
├── features/configurator/
│   ├── ConfiguratorContext.tsx   reducer + context (the only state store)
│   ├── steps.ts                  wizard step registry
│   ├── types.ts                  domain types
│   ├── placeholderOptions.ts     temporary stand-in for design variants
│   └── useWizardNavigation.ts    URL + draft → wizard chrome state
├── pages/                one file per route
└── lib/                  cn(), createId()
```

## Layout model

`AppShell` is `h-dvh` with one scroll region, so routes can use `min-h-full`
together with `sticky` edges. That is what lets the wizard pin its progress bar
to the top and its navigation to the bottom without a second scrollbar.

Responsive behaviour:

- **< lg** — global nav becomes a drawer; the wizard step list is replaced by the
  segmented progress bar; the selection summary collapses into a `<details>` panel.
- **lg** — global nav rail (collapsed to icons inside the wizard) + step nav + content.
- **xl** — the right-hand selection summary column appears.

## Wizard steps are data

`WIZARD_STEPS` in `features/configurator/steps.ts` drives the step sidebar,
progress indicator, review list, report sections and next/back navigation. Adding
a step is one entry in that array; no route, layout or navigation edits needed.

## What is deliberately not built yet

- **Design option variants.** Every step renders the three neutral presets from
  `placeholderOptions.ts`. Replace that module with per-step catalogues; selection
  state, summary and completion logic already work against option ids.
- **Cross-session persistence.** Users can save, reopen and delete complete
  project snapshots during the current browser session. A refresh clears them
  by design; there is no `localStorage`, database or backend.
