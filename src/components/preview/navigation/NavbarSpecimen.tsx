import type { CSSProperties, ReactNode } from "react";
import {
  NavAction,
  NavBrand,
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
import { ChevronDownIcon, MenuIcon } from "@/components/ui/icons";
import { NAV_SAMPLE } from "@/features/variants/data/navigation/sampleContent";
import type { NavbarSpec } from "@/features/variants/data/navigation/navbarVariants";
import { withAlpha } from "@/lib/color";

/**
 * One navbar variant, drawn as chrome above a hint of page content — a top bar
 * only makes sense in relation to what it sits on top of, and the rule under a
 * bar cannot be judged without something underneath it.
 */

const SAMPLE = NAV_SAMPLE.navbar;

/** Nav labels sit below the theme's button size: a card is narrower than a page. */
const LABEL_SCALE = 0.84;

export function NavbarSpecimen({ spec }: { spec: NavbarSpec }) {
  const theme = useNavTheme();
  const ns = navSurface(theme, spec.tone);

  const container = navContainerStyle(theme, ns, {
    edge: spec.edge,
    radius: spec.radius,
    maxRadius: spec.floating ? 999 : 14,
    shadow: spec.shadow,
  });

  const bar = (
    <nav aria-label="Main" style={{ ...container, overflow: "hidden" }}>
      {spec.pattern === "two-row" ? <UtilityStrip theme={theme} ns={ns} /> : null}

      <Row theme={theme} spec={spec}>
        <Body theme={theme} ns={ns} spec={spec} />
      </Row>

      {spec.pattern === "collapsed" ? (
        <MenuSheet theme={theme} ns={ns} spec={spec} />
      ) : null}

      {spec.pattern === "mega" ? <MegaPanel theme={theme} ns={ns} /> : null}
    </nav>
  );

  // A floating bar is inset from the page; every other bar is drawn edge to edge.
  return (
    <NavStage theme={theme} bleed={!spec.floating} minHeight="6.25rem">
      {bar}
      <NavPageStub theme={theme} padded={!spec.floating} />
    </NavStage>
  );
}

/** The bar's own padded row. */
function Row({
  theme,
  spec,
  children,
}: {
  theme: NavTheme;
  spec: NavbarSpec;
  children: ReactNode;
}) {
  const { y, x } = theme.density(spec.density);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        minWidth: 0,
        padding: `${spec.pattern === "stacked" ? y + 1 : y}px ${x}px`,
      }}
    >
      {children}
    </div>
  );
}

/** What the row contains, which is the whole difference between the patterns. */
function Body({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: NavbarSpec;
}) {
  if (spec.pattern === "centered") {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: 8,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Links theme={theme} ns={ns} spec={spec} slice={[0, 1]} />
        <NavBrand
          theme={theme}
          ns={ns}
          label={NAV_SAMPLE.brand}
          mark={NAV_SAMPLE.brandMark}
        />
        <Links theme={theme} ns={ns} spec={spec} slice={[1, 3]} align="flex-end" />
      </div>
    );
  }

  if (spec.pattern === "collapsed") {
    return (
      <>
        <NavBrand
          theme={theme}
          ns={ns}
          label={NAV_SAMPLE.brand}
          mark={NAV_SAMPLE.brandMark}
        />
        <span style={{ flex: 1 }} />
        <MenuButton theme={theme} ns={ns} spec={spec} />
      </>
    );
  }

  return (
    <>
      <NavBrand
        theme={theme}
        ns={ns}
        label={NAV_SAMPLE.brand}
        mark={NAV_SAMPLE.brandMark}
        markOnly
      />
      <Links theme={theme} ns={ns} spec={spec} slice={[0, 3]} />
      <span style={{ flex: 1, minWidth: 4 }} />
      {spec.action ? (
        <NavAction theme={theme} ns={ns} label={SAMPLE.action} compact />
      ) : null}
    </>
  );
}

/**
 * The link row. One list, one active treatment, so every navbar variant marks
 * its current page through the same helper.
 */
function Links({
  theme,
  ns,
  spec,
  slice,
  align = "flex-start",
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: NavbarSpec;
  /** Which links to draw, so the centred variant can split them. */
  slice: [number, number];
  align?: CSSProperties["justifyContent"];
}) {
  const stacked = spec.pattern === "stacked";
  const { y, x } = theme.density(spec.density);

  return (
    <ul
      style={{
        display: "flex",
        alignItems: "stretch",
        justifyContent: align,
        gap: spec.dividers ? 0 : 2,
        listStyle: "none",
        margin: 0,
        padding: 0,
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      {SAMPLE.links.slice(slice[0], slice[1]).map((link, offset) => {
        const index = slice[0] + offset;
        const active = index === SAMPLE.activeIndex;
        const visual = navItemVisual(theme, ns, {
          treatment: spec.active,
          active,
          radius: spec.radius,
          maxRadius: 8,
        });

        return (
          <li
            key={link.label}
            style={{
              minWidth: 0,
              display: "flex",
              paddingLeft: spec.dividers && index > slice[0] ? 1 : 0,
              borderLeft:
                spec.dividers && index > slice[0]
                  ? `1px solid ${ns.divider}`
                  : undefined,
            }}
          >
            <span
              aria-current={active ? "page" : undefined}
              style={{
                ...visual.box,
                display: "flex",
                alignItems: "center",
                minWidth: 0,
                padding: stacked
                  ? `${y - 1}px ${Math.round(x * 0.6)}px`
                  : `${Math.max(3, y - 1)}px ${Math.round(x * 0.7)}px`,
              }}
            >
              <NavItemBody
                theme={theme}
                ns={ns}
                visual={visual}
                label={link.label}
                icon={spec.icons ? link.icon : undefined}
                layout={stacked ? "stack" : "row"}
                iconSize={stacked ? 15 : 13}
                scale={LABEL_SCALE}
                trailing={
                  spec.pattern === "mega" && active ? (
                    <ChevronDownIcon
                      aria-hidden="true"
                      style={{ width: 11, height: 11, color: visual.color }}
                    />
                  ) : null
                }
              />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The thin second tier of the two-row variant. */
function UtilityStrip({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
        padding: "3px 10px",
        backgroundColor: withAlpha(ns.divider, 0.3),
        borderBottom: `1px solid ${ns.divider}`,
      }}
    >
      {SAMPLE.utility.map((item) => (
        <span
          key={item}
          style={{ ...theme.type("small", 0.86), color: ns.muted }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function MenuButton({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: NavbarSpec;
}) {
  return (
    <span
      style={{
        ...theme.type("button", LABEL_SCALE),
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "4px 8px",
        borderRadius: theme.radius(spec.radius, 8),
        border: `${theme.borderWidth}px solid ${ns.divider}`,
        color: ns.heading,
        flexShrink: 0,
      }}
    >
      <MenuIcon aria-hidden="true" style={{ width: 13, height: 13 }} />
      {SAMPLE.menu}
    </span>
  );
}

/** The links the collapsed variant reveals, stacked under the bar. */
function MenuSheet({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: NavbarSpec;
}) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: "4px 8px 8px",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        borderTop: `1px solid ${ns.divider}`,
      }}
    >
      {SAMPLE.links.map((link, index) => {
        const active = index === SAMPLE.activeIndex;
        const visual = navItemVisual(theme, ns, {
          treatment: spec.active,
          active,
          radius: spec.radius,
        });

        return (
          <li key={link.label} style={{ minWidth: 0 }}>
            <span
              aria-current={active ? "page" : undefined}
              style={{
                ...visual.box,
                display: "flex",
                alignItems: "center",
                padding: "5px 8px",
                minWidth: 0,
              }}
            >
              <NavItemBody
                theme={theme}
                ns={ns}
                visual={visual}
                label={link.label}
                icon={spec.icons ? link.icon : undefined}
                iconSize={13}
                scale={LABEL_SCALE}
              />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** The grouped panel the mega-menu variant drops from its active link. */
function MegaPanel({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 8,
        padding: "8px 10px 10px",
        borderTop: `1px solid ${ns.divider}`,
        backgroundColor: withAlpha(ns.divider, 0.16),
      }}
    >
      {SAMPLE.mega.columns.map((column) => (
        <div key={column.heading} style={{ minWidth: 0 }}>
          <p
            style={{
              ...theme.type("label", 0.8),
              margin: 0,
              color: ns.muted,
            }}
          >
            {column.heading}
          </p>
          <ul
            style={{
              listStyle: "none",
              margin: "3px 0 0",
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {column.items.map((item) => (
              <li
                key={item}
                style={{
                  ...theme.type("small", 0.94),
                  color: ns.body,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  minWidth: 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                <NavGlyph icon="invoices" color={ns.muted} size={11} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
