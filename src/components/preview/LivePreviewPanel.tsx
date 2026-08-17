import { paletteTokens } from "@/components/preview/paletteTokens";
import { Badge } from "@/components/ui/Badge";
import {
  COLOR_ROLE_IDS,
  COLOR_ROLE_LABELS,
  COLOR_ROLE_USAGE,
} from "@/features/variants/data/colorPalettes";
import { typeStyleFor } from "@/features/variants/data/typographyPairings";
import type { TypographyPairing } from "@/features/variants/data/typographyPairings";
import type { PaletteTokens } from "@/components/preview/paletteTokens";
import { useDesignSelection } from "@/features/variants/useDesignSelection";
import { cn } from "@/lib/cn";

/**
 * A miniature product dashboard rendered entirely from the currently selected
 * palette and typography pairing. Nothing here is styled by the app's own
 * theme: every colour comes from the palette's roles and every text style from
 * the pairing's six roles, so choosing a card on either page changes this panel
 * on the same click.
 */

/** Sample content for the mock. Not configuration — it never leaves this file. */
const NAV_ITEMS = ["Overview", "Revenue", "Customers", "Payouts", "Settings"];

const STAT_TILES = [
  { label: "Revenue", value: "€48,210", delta: "+6.4%", role: "success" },
  { label: "Active seats", value: "1,284", delta: "+12", role: "success" },
  { label: "Churn", value: "2.1%", delta: "+0.3%", role: "warning" },
  { label: "Failed payouts", value: "3", delta: "−1", role: "error" },
] as const;

const CHART_BARS = [38, 52, 44, 61, 55, 78, 66, 84];

const TABLE_ROWS = [
  { account: "Halvorsen Group", plan: "Enterprise", status: "Active", role: "success" },
  { account: "Meridian Labs", plan: "Growth", status: "Trial ends soon", role: "warning" },
  { account: "Castellan BV", plan: "Growth", status: "Payment failed", role: "error" },
  { account: "Orbit Studio", plan: "Starter", status: "Onboarding", role: "information" },
] as const;

interface PreviewProps {
  tokens: PaletteTokens;
  pairing: TypographyPairing;
}

/** Everything inside the mock is rendered at this fraction of the real scale. */
const PREVIEW_SCALE = 0.85;

export function LivePreviewPanel({ className }: { className?: string }) {
  const { palette, pairing, hasPalette, hasPairing } = useDesignSelection();
  const tokens = paletteTokens(palette);

  return (
    <section
      aria-label="Live preview"
      className={cn(
        "border-line bg-surface overflow-hidden rounded-xl border shadow-xs",
        className,
      )}
    >
      <header className="border-line flex flex-wrap items-start justify-between gap-3 border-b px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-900">Live preview</h2>
          <p className="mt-1 text-sm text-slate-500">
            The same screen, drawn with your current color and type decisions.
            It updates the moment you mark a card.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={hasPalette ? "brand" : "neutral"}>
            {hasPalette ? palette.name : `${palette.name} (default)`}
          </Badge>
          <Badge tone={hasPairing ? "brand" : "neutral"}>
            {hasPairing ? pairing.name : `${pairing.name} (default)`}
          </Badge>
        </div>
      </header>

      <div className="p-4 sm:p-5">
        <div
          className="overflow-hidden rounded-xl border"
          style={{
            backgroundColor: tokens.surface.canvas,
            borderColor: tokens.surface.border,
          }}
        >
          <TopBar tokens={tokens} pairing={pairing} />

          <div className="flex">
            <SideNav tokens={tokens} pairing={pairing} />

            <div className="min-w-0 flex-1 space-y-4 p-4">
              <PageHeading tokens={tokens} pairing={pairing} />
              <StatRow tokens={tokens} pairing={pairing} />

              <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <ChartCard tokens={tokens} pairing={pairing} />
                <NoticeCard tokens={tokens} pairing={pairing} />
              </div>

              <AccountsCard tokens={tokens} pairing={pairing} />
            </div>
          </div>
        </div>

        <RoleLegend tokens={tokens} className="mt-4" />
      </div>
    </section>
  );
}

/** What each role in the active palette is doing in the mock above. */
function RoleLegend({
  tokens,
  className,
}: {
  tokens: PaletteTokens;
  className?: string;
}) {
  return (
    <dl className={cn("grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {COLOR_ROLE_IDS.map((role) => (
        <div key={role} className="flex gap-2">
          <span
            className="mt-0.5 size-3 shrink-0 rounded-full ring-1 ring-black/5"
            style={{ backgroundColor: tokens.roles[role].base }}
          />
          <div className="min-w-0">
            <dt className="text-xs font-medium text-slate-700">
              {COLOR_ROLE_LABELS[role]}
            </dt>
            <dd className="text-[11px] leading-snug text-slate-500">
              {COLOR_ROLE_USAGE[role]}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function TopBar({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;

  return (
    <div
      className="flex items-center justify-between gap-4 border-b px-4 py-2.5"
      style={{ backgroundColor: surface.surface, borderColor: surface.border }}
    >
      <div className="flex items-center gap-2">
        <span
          className="grid size-6 shrink-0 place-items-center rounded-md text-[11px] font-bold"
          style={{ backgroundColor: roles.primary.base, color: roles.primary.on }}
        >
          N
        </span>
        <span
          style={{
            ...typeStyleFor(pairing, "subheading", PREVIEW_SCALE * 0.85),
            color: surface.heading,
          }}
        >
          Northwind Analytics
        </span>
      </div>

      <div className="hidden items-center gap-3 sm:flex">
        <span
          style={{
            ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
            color: surface.muted,
          }}
        >
          Search accounts
        </span>
        <span
          className="rounded-full px-2 py-0.5"
          style={{
            ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
            backgroundColor: roles.accent.soft,
            color: roles.accent.onSoft,
          }}
        >
          Beta
        </span>
        <span
          className="grid size-6 place-items-center rounded-full text-[10px] font-semibold"
          style={{
            backgroundColor: roles.secondary.base,
            color: roles.secondary.on,
          }}
        >
          AK
        </span>
      </div>
    </div>
  );
}

function SideNav({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;

  return (
    <nav
      aria-hidden="true"
      className="hidden w-40 shrink-0 space-y-1 border-r p-3 sm:block"
      style={{ backgroundColor: surface.surface, borderColor: surface.border }}
    >
      {NAV_ITEMS.map((item, index) => {
        const isActive = index === 0;

        return (
          <span
            key={item}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5"
            style={{
              ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
              backgroundColor: isActive ? roles.primary.soft : "transparent",
              color: isActive ? roles.primary.onSoft : surface.muted,
              fontWeight: isActive ? 600 : undefined,
            }}
          >
            <span
              className="size-1.5 rounded-full"
              style={{
                backgroundColor: isActive
                  ? roles.primary.base
                  : roles.neutral.base,
              }}
            />
            {item}
          </span>
        );
      })}
    </nav>
  );
}

function PageHeading({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;

  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <p
          style={{
            ...typeStyleFor(pairing, "label", PREVIEW_SCALE),
            color: surface.muted,
          }}
        >
          Q3 · Europe
        </p>
        <h3
          className="mt-1"
          style={{
            ...typeStyleFor(pairing, "heading", PREVIEW_SCALE),
            color: surface.heading,
          }}
        >
          Quarterly performance
        </h3>
        <p
          className="mt-1 max-w-md"
          style={{
            ...typeStyleFor(pairing, "paragraph", PREVIEW_SCALE),
            color: surface.body,
          }}
        >
          Figures are provisional until the quarter closes and refresh every hour.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span
          className="rounded-lg border px-3 py-2"
          style={{
            ...typeStyleFor(pairing, "button", PREVIEW_SCALE),
            borderColor: surface.border,
            color: surface.body,
          }}
        >
          Export
        </span>
        <span
          className="rounded-lg px-3 py-2"
          style={{
            ...typeStyleFor(pairing, "button", PREVIEW_SCALE),
            backgroundColor: roles.primary.base,
            color: roles.primary.on,
          }}
        >
          View full report
        </span>
      </div>
    </div>
  );
}

function StatRow({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {STAT_TILES.map((tile) => (
        <div
          key={tile.label}
          className="rounded-lg border p-3"
          style={{
            backgroundColor: surface.surface,
            borderColor: surface.border,
          }}
        >
          <p
            style={{
              ...typeStyleFor(pairing, "label", PREVIEW_SCALE),
              color: surface.muted,
            }}
          >
            {tile.label}
          </p>
          <p
            className="mt-1.5"
            style={{
              ...typeStyleFor(pairing, "subheading", PREVIEW_SCALE * 1.15),
              color: surface.heading,
            }}
          >
            {tile.value}
          </p>
          <span
            className="mt-1.5 inline-flex rounded-full px-1.5 py-0.5"
            style={{
              ...typeStyleFor(pairing, "small", PREVIEW_SCALE * 0.95),
              backgroundColor: roles[tile.role].soft,
              color: roles[tile.role].onSoft,
            }}
          >
            {tile.delta} vs Q2
          </span>
        </div>
      ))}
    </div>
  );
}

function ChartCard({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;
  const peak = Math.max(...CHART_BARS);

  return (
    <div
      className="rounded-lg border p-3"
      style={{ backgroundColor: surface.surface, borderColor: surface.border }}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h4
          style={{
            ...typeStyleFor(pairing, "subheading", PREVIEW_SCALE),
            color: surface.heading,
          }}
        >
          Revenue by week
        </h4>
        <span
          style={{
            ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
            color: surface.muted,
          }}
        >
          Last 8 weeks
        </span>
      </div>

      <div className="mt-3 flex h-24 items-end gap-1.5" aria-hidden="true">
        {CHART_BARS.map((value, index) => (
          <span
            key={`${value}-${index}`}
            className="w-full rounded-t-sm"
            style={{
              height: `${value}%`,
              backgroundColor:
                value === peak ? roles.accent.base : roles.primary.base,
              opacity: value === peak ? 1 : 0.8,
            }}
          />
        ))}
      </div>

      <p
        className="mt-2"
        style={{
          ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
          color: surface.muted,
        }}
      >
        Peak week highlighted in the accent color.
      </p>
    </div>
  );
}

function NoticeCard({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;

  const notices = [
    {
      role: "information" as const,
      title: "Two new integrations",
      body: "Xero and Stripe Billing are now available on Growth plans.",
    },
    {
      role: "warning" as const,
      title: "Seat limit approaching",
      body: "1,284 of 1,400 seats in use across your workspace.",
    },
  ];

  return (
    <div
      className="rounded-lg border p-3"
      style={{ backgroundColor: surface.surface, borderColor: surface.border }}
    >
      <h4
        style={{
          ...typeStyleFor(pairing, "subheading", PREVIEW_SCALE),
          color: surface.heading,
        }}
      >
        Needs attention
      </h4>

      <div className="mt-3 space-y-2">
        {notices.map((notice) => (
          <div
            key={notice.role}
            className="rounded-md border-l-2 p-2"
            style={{
              backgroundColor: roles[notice.role].soft,
              borderColor: roles[notice.role].base,
            }}
          >
            <p
              style={{
                ...typeStyleFor(pairing, "label", PREVIEW_SCALE),
                color: roles[notice.role].onSoft,
              }}
            >
              {notice.title}
            </p>
            <p
              className="mt-1"
              style={{
                ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
                color: surface.body,
              }}
            >
              {notice.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountsCard({ tokens, pairing }: PreviewProps) {
  const { roles, surface } = tokens;

  return (
    <div
      className="overflow-hidden rounded-lg border"
      style={{ backgroundColor: surface.surface, borderColor: surface.border }}
    >
      <div
        className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.1fr)] gap-3 border-b px-3 py-2"
        style={{ borderColor: surface.border }}
      >
        {["Account", "Plan", "Status"].map((column) => (
          <span
            key={column}
            style={{
              ...typeStyleFor(pairing, "label", PREVIEW_SCALE),
              color: surface.muted,
            }}
          >
            {column}
          </span>
        ))}
      </div>

      {TABLE_ROWS.map((row, index) => (
        <div
          key={row.account}
          className={cn(
            "grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-3 px-3 py-2",
            index > 0 && "border-t",
          )}
          style={{ borderColor: surface.border }}
        >
          <span
            className="truncate"
            style={{
              ...typeStyleFor(pairing, "paragraph", PREVIEW_SCALE * 0.95),
              color: surface.heading,
            }}
          >
            {row.account}
          </span>
          <span
            style={{
              ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
              color: surface.body,
            }}
          >
            {row.plan}
          </span>
          <span
            className="inline-flex w-fit rounded-full px-2 py-0.5"
            style={{
              ...typeStyleFor(pairing, "small", PREVIEW_SCALE),
              backgroundColor: roles[row.role].soft,
              color: roles[row.role].onSoft,
            }}
          >
            {row.status}
          </span>
        </div>
      ))}
    </div>
  );
}
