import type { CSSProperties, ReactNode } from "react";
import {
  NavGlyph,
  NavStage,
  navContainerStyle,
  navItemVisual,
  navSurface,
  useNavTheme,
  type NavSurface,
  type NavTheme,
} from "@/components/preview/navigation/chrome";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisIcon,
} from "@/components/ui/icons";
import type { BreadcrumbSpec } from "@/features/variants/data/navigation/breadcrumbVariants";
import { NAV_SAMPLE } from "@/features/variants/data/navigation/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One breadcrumb variant. All ten sit at the same place in the same hierarchy,
 * so what is being compared is how much of the path each one is willing to show
 * and how hard it makes going back up.
 */

const SAMPLE = NAV_SAMPLE.breadcrumb;
const CRUMB_SCALE = 0.98;

/** Ancestors, root first. The current page is drawn separately by every pattern. */
const ANCESTORS = [SAMPLE.home, ...SAMPLE.trail];

export function BreadcrumbSpecimen({ spec }: { spec: BreadcrumbSpec }) {
  const theme = useNavTheme();
  const ns = navSurface(theme, spec.tone);
  const { y, x } = theme.density(spec.density);

  const contained = spec.edge !== "none" || spec.tone !== "transparent";

  const container: CSSProperties = {
    ...navContainerStyle(theme, ns, {
      edge: spec.edge,
      radius: spec.radius,
      maxRadius: 999,
    }),
    padding: contained ? `${Math.max(4, y - 2)}px ${Math.round(x * 0.8)}px` : 0,
    minWidth: 0,
  };

  return (
    <NavStage theme={theme} minHeight="4.75rem">
      <nav aria-label="Breadcrumb" style={container}>
        <Trail theme={theme} ns={ns} spec={spec} />
      </nav>
    </NavStage>
  );
}

function Trail({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: BreadcrumbSpec;
}) {
  if (spec.pattern === "back") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
        <span
          style={{
            ...theme.type("small", CRUMB_SCALE),
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            color: ns.accent,
            fontWeight: 600,
            minWidth: 0,
          }}
        >
          <ChevronLeftIcon aria-hidden="true" style={{ width: 12, height: 12 }} />
          <span style={ellipsis}>{SAMPLE.back}</span>
        </span>
        <PageTitle theme={theme} ns={ns} />
      </div>
    );
  }

  if (spec.pattern === "title") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
        <List theme={theme} ns={ns} spec={spec} crumbs={ANCESTORS} currentInList={false} />
        <PageTitle theme={theme} ns={ns} />
      </div>
    );
  }

  if (spec.pattern === "ribbon") {
    return <Ribbon theme={theme} ns={ns} spec={spec} />;
  }

  if (spec.pattern === "switcher") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
        <List theme={theme} ns={ns} spec={spec} crumbs={ANCESTORS} currentInList />
        <SiblingList theme={theme} ns={ns} spec={spec} />
      </div>
    );
  }

  // The collapsed variant keeps the root and the current page and folds the
  // middle behind an overflow control.
  const crumbs =
    spec.pattern === "collapsed" ? [ANCESTORS[0], OVERFLOW_CRUMB] : ANCESTORS;

  return (
    <List theme={theme} ns={ns} spec={spec} crumbs={crumbs} currentInList />
  );
}

/** Sentinel standing in for the folded middle of the trail. */
const OVERFLOW_CRUMB = "…";

const ellipsis: CSSProperties = {
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

/**
 * The ordered list itself. Separators are decorative, so they are hidden from
 * assistive technology — the list order already carries the hierarchy.
 */
function List({
  theme,
  ns,
  spec,
  crumbs,
  currentInList,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: BreadcrumbSpec;
  crumbs: string[];
  /** False when the current page is rendered as a heading instead. */
  currentInList: boolean;
}) {
  const current = navItemVisual(theme, ns, {
    treatment: spec.active,
    active: true,
    radius: spec.radius,
    maxRadius: 999,
  });

  return (
    <ol
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        rowGap: 2,
        columnGap: spec.crumb === "pill" ? 4 : 5,
        minWidth: 0,
      }}
    >
      {crumbs.map((crumb, index) => (
        <li key={crumb} style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          {index > 0 ? <Separator theme={theme} ns={ns} spec={spec} /> : null}
          <Crumb theme={theme} ns={ns} spec={spec} label={crumb} root={index === 0} />
        </li>
      ))}

      {currentInList ? (
        <li style={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          <Separator theme={theme} ns={ns} spec={spec} />
          <span
            aria-current="page"
            style={{
              ...current.box,
              ...theme.type("small", CRUMB_SCALE),
              display: "inline-flex",
              alignItems: "center",
              gap: 3,
              padding:
                spec.active === "weight" || spec.active === "dot"
                  ? 0
                  : "2px 7px",
              fontWeight: current.fontWeight,
              color: current.color,
              ...ellipsis,
            }}
          >
            {SAMPLE.current}
            {spec.pattern === "switcher" ? (
              <ChevronDownIcon
                aria-hidden="true"
                style={{ width: 11, height: 11, flexShrink: 0 }}
              />
            ) : null}
          </span>
        </li>
      ) : null}
    </ol>
  );
}

/** One ancestor: plain text, an underlined link, a pill, or the home glyph. */
function Crumb({
  theme,
  ns,
  spec,
  label,
  root,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: BreadcrumbSpec;
  label: string;
  root: boolean;
}) {
  const overflow = label === OVERFLOW_CRUMB;

  const base: CSSProperties = {
    ...theme.type("small", CRUMB_SCALE),
    display: "inline-flex",
    alignItems: "center",
    gap: 3,
    color: ns.body,
    textDecoration: spec.underlined && !overflow ? "underline" : "none",
    textUnderlineOffset: 2,
    ...ellipsis,
  };

  const pill: CSSProperties =
    spec.crumb === "pill"
      ? {
          padding: "2px 7px",
          borderRadius: theme.radius(spec.radius, 999),
          backgroundColor: withAlpha(ns.divider, 0.45),
          textDecoration: "none",
        }
      : {};

  if (overflow) {
    return (
      <span
        aria-label="Show hidden levels"
        style={{
          ...base,
          padding: "1px 4px",
          borderRadius: theme.radius(spec.radius, 6),
          border: `${theme.borderWidth}px solid ${ns.divider}`,
          color: ns.muted,
        }}
      >
        <EllipsisIcon aria-hidden="true" style={{ width: 12, height: 12 }} />
      </span>
    );
  }

  if (root && spec.homeIcon) {
    return (
      <span aria-label={label} role="img" style={{ ...base, ...pill }}>
        <NavGlyph icon="home" color={ns.body} size={13} />
      </span>
    );
  }

  return <span style={{ ...base, ...pill }}>{label}</span>;
}

function Separator({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: BreadcrumbSpec;
}) {
  if (spec.separator === "none") return null;

  const marks: Record<"slash" | "dot", string> = { slash: "/", dot: "·" };

  if (spec.separator === "chevron") {
    return (
      <ChevronRightIcon
        aria-hidden="true"
        style={{
          width: 11,
          height: 11,
          flexShrink: 0,
          marginRight: 4,
          color: ns.muted,
        }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{
        ...theme.type("small", CRUMB_SCALE),
        color: ns.muted,
        flexShrink: 0,
        marginRight: 4,
      }}
    >
      {marks[spec.separator]}
    </span>
  );
}

/** The page heading, for the two variants that pair the trail with a title. */
function PageTitle({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <span
      style={{
        ...theme.type("subheading", 0.82),
        color: ns.heading,
        ...ellipsis,
      }}
    >
      {SAMPLE.title}
    </span>
  );
}

/** Interlocking arrow segments. */
function Ribbon({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: BreadcrumbSpec;
}) {
  // Root, immediate parent, current page: an arrow ribbon cannot wrap, so it is
  // the one pattern that has to drop a level rather than run onto a second line.
  const segments = [SAMPLE.home, SAMPLE.trail[SAMPLE.trail.length - 1]];
  const notch = 7;

  return (
    <ol
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        alignItems: "stretch",
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      {segments.map((segment, index) => (
        <li
          key={segment}
          style={{
            minWidth: 0,
            marginLeft: index === 0 ? 0 : -notch,
            zIndex: segments.length - index,
          }}
        >
          <span
            style={{
              ...theme.type("small", 0.94),
              display: "flex",
              alignItems: "center",
              height: "100%",
              padding: `3px ${notch + 8}px 3px ${index === 0 ? 8 : notch + 8}px`,
              backgroundColor: withAlpha(ns.divider, 0.5),
              color: ns.body,
              clipPath: `polygon(0 0, calc(100% - ${notch}px) 0, 100% 50%, calc(100% - ${notch}px) 100%, 0 100%${index === 0 ? "" : `, ${notch}px 50%`})`,
              ...ellipsis,
            }}
          >
            {segment}
          </span>
        </li>
      ))}

      <li style={{ minWidth: 0, marginLeft: -notch }}>
        <span
          aria-current="page"
          style={{
            ...theme.type("small", 0.94),
            display: "flex",
            alignItems: "center",
            height: "100%",
            fontWeight: 600,
            padding: `3px 10px 3px ${notch + 8}px`,
            backgroundColor: ns.accent,
            color: ns.onAccent,
            borderRadius: `0 ${theme.radius(spec.radius, 4)}px ${theme.radius(spec.radius, 4)}px 0`,
            clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%, ${notch}px 50%)`,
            ...ellipsis,
          }}
        >
          {SAMPLE.current}
        </span>
      </li>
    </ol>
  );
}

/** The siblings the switcher variant offers, shown open. */
function SiblingList({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: BreadcrumbSpec;
}): ReactNode {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 3,
        alignSelf: "flex-start",
        minWidth: 92,
        borderRadius: theme.radius(spec.radius, 10),
        border: `${theme.borderWidth}px solid ${ns.border}`,
        backgroundColor: ns.background === "transparent" ? theme.tokens.surface.surface : ns.background,
        boxShadow: theme.shadow("raised"),
      }}
    >
      {SAMPLE.siblings.map((sibling) => (
        <li
          key={sibling}
          style={{
            ...theme.type("small", 0.94),
            padding: "2px 6px",
            borderRadius: theme.radius(spec.radius, 6),
            color: ns.body,
            ...ellipsis,
          }}
        >
          {sibling}
        </li>
      ))}
    </ul>
  );
}
