import type { ReactNode } from "react";
import {
  NavBrand,
  NavCount,
  NavGlyph,
  NavItemBody,
  NavPageStub,
  NavStage,
  navContainerStyle,
  navItemVisual,
  navSurface,
  useNavTheme,
  type NavSurface,
  type NavTheme,
} from "@/components/preview/navigation/chrome";
import { ChevronUpIcon } from "@/components/ui/icons";
import { NAV_SAMPLE } from "@/features/variants/data/navigation/sampleContent";
import type { SidebarSpec } from "@/features/variants/data/navigation/sidebarVariants";
import type { NavIconKey } from "@/features/variants/data/navigation/types";
import { withAlpha } from "@/lib/color";

/**
 * One sidebar variant, drawn beside a hint of page content — the whole argument
 * about a sidebar is how much width it takes from the thing it navigates, which
 * is invisible unless the content is in the frame too.
 */

const SAMPLE = NAV_SAMPLE.sidebar;
const LABEL_SCALE = 0.84;

/** Every pattern navigates to the same page, so "current" is resolved by label. */
const ACTIVE_LABEL = SAMPLE.sections[0].items[SAMPLE.activeIndex].label;

interface Row {
  label: string;
  icon: NavIconKey;
  count: string;
}

const ALL_ROWS: Row[] = SAMPLE.sections.flatMap((section) => [...section.items]);

export function SidebarSpecimen({ spec }: { spec: SidebarSpec }) {
  const theme = useNavTheme();
  const ns = navSurface(theme, spec.tone);
  const isRail = spec.pattern === "rail" || spec.pattern === "rail-panel";

  const width = isRail ? 34 : spec.density === "spacious" ? 128 : 116;

  const sidebar = (
    <nav
      aria-label="Sections"
      style={{
        ...navContainerStyle(theme, ns, {
          edge: spec.edge,
          radius: spec.radius,
          maxRadius: 14,
          shadow: spec.shadow,
        }),
        width,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <BrandRow theme={theme} ns={ns} spec={spec} markOnly={isRail} />
      <Content theme={theme} ns={ns} spec={spec} />
    </nav>
  );

  return (
    <NavStage theme={theme} bleed={!spec.floating} minHeight="8.5rem">
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          gap: spec.floating ? 10 : 0,
          flex: 1,
          minWidth: 0,
        }}
      >
        {sidebar}
        {spec.pattern === "rail-panel" ? (
          <ChildPanel theme={theme} ns={ns} spec={spec} />
        ) : null}
        <NavPageStub theme={theme} lines={3} padded={!spec.floating} />
      </div>
    </NavStage>
  );
}

function BrandRow({
  theme,
  ns,
  spec,
  markOnly,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
  markOnly: boolean;
}) {
  const { y, x } = theme.density(spec.density);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: markOnly ? "center" : "flex-start",
        padding: `${y}px ${Math.round(x * 0.65)}px`,
        borderBottom: `1px solid ${ns.divider}`,
        minWidth: 0,
      }}
    >
      <NavBrand
        theme={theme}
        ns={ns}
        label={NAV_SAMPLE.brand}
        mark={NAV_SAMPLE.brandMark}
        markOnly={markOnly}
      />
    </div>
  );
}

/** What fills the column below the wordmark — the difference between patterns. */
function Content({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
}) {
  const { y } = theme.density(spec.density);
  const pad = { padding: `${Math.max(4, y - 2)}px 4px` };

  if (spec.pattern === "grouped") {
    return (
      <div style={pad}>
        {SAMPLE.sections.map((section) => (
          <div key={section.heading} style={{ marginBottom: 4 }}>
            <p
              style={{
                ...theme.type("label", 0.74),
                margin: "2px 0 2px 8px",
                color: ns.muted,
              }}
            >
              {section.heading}
            </p>
            <Rows theme={theme} ns={ns} spec={spec} rows={[...section.items]} />
          </div>
        ))}
      </div>
    );
  }

  if (spec.pattern === "rail" || spec.pattern === "rail-panel") {
    return (
      <div style={{ padding: "5px 0", display: "flex", justifyContent: "center" }}>
        <RailIcons theme={theme} ns={ns} spec={spec} />
      </div>
    );
  }

  if (spec.pattern === "tree") {
    return (
      <div style={pad}>
        <Tree theme={theme} ns={ns} spec={spec} />
      </div>
    );
  }

  if (spec.pattern === "account") {
    return (
      <>
        <div style={pad}>
          <Rows theme={theme} ns={ns} spec={spec} rows={ALL_ROWS.slice(0, 3)} />
        </div>
        <AccountBlock theme={theme} ns={ns} spec={spec} />
      </>
    );
  }

  return (
    <div style={pad}>
      <Rows
        theme={theme}
        ns={ns}
        spec={spec}
        rows={ALL_ROWS.slice(0, 4)}
        flush={spec.rowRules}
      />
    </div>
  );
}

/** The list itself. One helper, so every sidebar row is padded the same way. */
function Rows({
  theme,
  ns,
  spec,
  rows,
  indent = 0,
  flush = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
  rows: Row[];
  /** Left inset for children drawn under a parent. */
  indent?: number;
  /** Ruled rows run edge to edge instead of sitting inside the padding. */
  flush?: boolean;
}) {
  const { y, x } = theme.density(spec.density);

  return (
    <ul
      style={{
        listStyle: "none",
        margin: flush ? "0 -4px" : 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: spec.rowRules ? 0 : 1,
        minWidth: 0,
      }}
    >
      {rows.map((row, index) => {
        const active = row.label === ACTIVE_LABEL;
        const visual = navItemVisual(theme, ns, {
          treatment: spec.active,
          active,
          radius: spec.radius,
          maxRadius: 8,
        });

        return (
          <li key={row.label} style={{ minWidth: 0, marginLeft: indent }}>
            <span
              aria-current={active ? "page" : undefined}
              style={{
                ...visual.box,
                display: "flex",
                alignItems: "center",
                gap: 6,
                minWidth: 0,
                padding: `${Math.max(4, y - 1)}px ${Math.round(x * 0.7)}px`,
                borderBottom:
                  spec.rowRules && index < rows.length - 1
                    ? `1px solid ${ns.divider}`
                    : undefined,
              }}
            >
              <NavItemBody
                theme={theme}
                ns={ns}
                visual={visual}
                label={row.label}
                icon={spec.icons ? row.icon : undefined}
                iconSize={13}
                scale={LABEL_SCALE}
              />
              {spec.counts && row.count ? (
                <>
                  <span style={{ flex: 1 }} />
                  <NavCount theme={theme} ns={ns} visual={visual}>
                    {row.count}
                  </NavCount>
                </>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The icon-only rail, labels dropped entirely. */
function RailIcons({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
}) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {ALL_ROWS.slice(0, 4).map((row) => {
        const active = row.label === ACTIVE_LABEL;
        const visual = navItemVisual(theme, ns, {
          treatment: spec.active,
          active,
          radius: spec.radius,
          maxRadius: 8,
        });

        return (
          <li key={row.label}>
            <span
              aria-current={active ? "page" : undefined}
              // The label is the accessible name a sighted user gets from a
              // tooltip, so it has to be on the element rather than only visual.
              aria-label={row.label}
              role="img"
              style={{
                ...visual.box,
                display: "grid",
                placeItems: "center",
                width: 24,
                height: 24,
              }}
            >
              <NavGlyph icon={row.icon} color={visual.color} size={14} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The second column: the children of whichever rail item is current. */
function ChildPanel({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
}) {
  return (
    // A second landmark rather than a bare div: the panel is navigation too, and
    // naming it after the open section is what tells them apart.
    <nav
      aria-label={ACTIVE_LABEL}
      style={{
        width: 96,
        flexShrink: 0,
        padding: "8px 6px",
        backgroundColor: withAlpha(ns.divider, 0.18),
        borderRight: `${theme.borderWidth}px solid ${ns.border}`,
      }}
    >
      <p
        style={{
          ...theme.type("label", 0.74),
          margin: "0 0 4px 6px",
          color: ns.muted,
        }}
      >
        {ACTIVE_LABEL}
      </p>
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {SAMPLE.children.map((child) => {
          const active = child === SAMPLE.activeChild;
          const visual = navItemVisual(theme, ns, {
            treatment: "soft",
            active,
            radius: spec.radius,
            maxRadius: 8,
          });

          return (
            <li key={child} style={{ minWidth: 0 }}>
              <span
                aria-current={active ? "page" : undefined}
                style={{
                  ...visual.box,
                  display: "block",
                  padding: "3px 6px",
                  ...theme.type("small", 0.98),
                  fontWeight: visual.fontWeight,
                  color: visual.color,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {child}
              </span>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** A parent expanded in place, its children indented against a connector. */
function Tree({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
}) {
  const { y, x } = theme.density(spec.density);
  const parents = ALL_ROWS.slice(0, 3);

  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        minWidth: 0,
      }}
    >
      {parents.map((row) => {
        const expanded = row.label === ACTIVE_LABEL;
        // The parent of the open branch is not itself the current page — the
        // child is — so it only reads as expanded, never as selected.
        const visual = navItemVisual(theme, ns, {
          treatment: spec.active,
          active: false,
          radius: spec.radius,
        });

        return (
          <li key={row.label} style={{ minWidth: 0 }}>
            <span
              aria-expanded={expanded ? true : undefined}
              style={{
                ...visual.box,
                display: "flex",
                alignItems: "center",
                gap: 6,
                minWidth: 0,
                padding: `${Math.max(4, y - 1)}px ${Math.round(x * 0.7)}px`,
              }}
            >
              <NavItemBody
                theme={theme}
                ns={ns}
                visual={visual}
                label={row.label}
                icon={spec.icons ? row.icon : undefined}
                iconSize={13}
                scale={LABEL_SCALE}
              />
              {expanded ? (
                <>
                  <span style={{ flex: 1 }} />
                  <ChevronUpIcon
                    aria-hidden="true"
                    style={{ width: 11, height: 11, color: ns.muted }}
                  />
                </>
              ) : null}
            </span>

            {expanded ? (
              <ul
                style={{
                  listStyle: "none",
                  margin: "1px 0 2px 15px",
                  padding: "0 0 0 8px",
                  borderLeft: `1px solid ${ns.divider}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                {SAMPLE.children.map((child) => {
                  const active = child === SAMPLE.activeChild;
                  const childVisual = navItemVisual(theme, ns, {
                    treatment: spec.active,
                    active,
                    radius: spec.radius,
                    maxRadius: 8,
                  });

                  return (
                    <li key={child} style={{ minWidth: 0 }}>
                      <span
                        aria-current={active ? "page" : undefined}
                        style={{
                          ...childVisual.box,
                          display: "block",
                          padding: "3px 6px",
                          ...theme.type("small", 0.98),
                          fontWeight: childVisual.fontWeight,
                          color: childVisual.color,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {child}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/** The signed-in account, pinned below the navigation behind a rule. */
function AccountBlock({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: SidebarSpec;
}): ReactNode {
  const { y, x } = theme.density(spec.density);

  return (
    <div
      style={{
        marginTop: "auto",
        display: "flex",
        alignItems: "center",
        gap: 6,
        minWidth: 0,
        padding: `${y}px ${Math.round(x * 0.65)}px`,
        borderTop: `1px solid ${ns.divider}`,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          ...theme.type("small", 0.86),
          display: "grid",
          placeItems: "center",
          width: 20,
          height: 20,
          flexShrink: 0,
          borderRadius: 999,
          fontWeight: 700,
          backgroundColor: ns.softAccent,
          color: ns.onSoftAccent,
        }}
      >
        {SAMPLE.account.initials}
      </span>
      <span style={{ minWidth: 0 }}>
        <span
          style={{
            ...theme.type("small", 0.94),
            display: "block",
            fontWeight: 600,
            color: ns.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {SAMPLE.account.name}
        </span>
        <span
          style={{
            ...theme.type("small", 0.84),
            display: "block",
            color: ns.muted,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {SAMPLE.account.role}
        </span>
      </span>
    </div>
  );
}
