import type { CSSProperties, ReactNode } from "react";
import {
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
  SpinnerIcon,
} from "@/components/ui/icons";
import { NAV_SAMPLE } from "@/features/variants/data/navigation/sampleContent";
import type { PaginationSpec } from "@/features/variants/data/navigation/paginationVariants";
import { withAlpha } from "@/lib/color";

/**
 * One pagination variant. Every card is on page three of the same 480 records,
 * so what differs is only how the next twenty are reached — and what the pattern
 * gives up to make that cheaper.
 */

const SAMPLE = NAV_SAMPLE.pagination;
const LABEL_SCALE = 0.98;

export function PaginationSpecimen({ spec }: { spec: PaginationSpec }) {
  const theme = useNavTheme();
  const ns = navSurface(theme, spec.tone);
  const { y } = theme.density(spec.density);

  return (
    <NavStage theme={theme} minHeight="4.75rem">
      <nav
        aria-label="Pagination"
        style={{
          ...navContainerStyle(theme, ns, {
            edge: spec.edge,
            radius: spec.radius,
            maxRadius: 14,
            shadow: spec.shadow,
          }),
          display: "flex",
          alignItems: "center",
          justifyContent: spec.spread ? "space-between" : "center",
          flexWrap: "wrap",
          gap: 6,
          minWidth: 0,
          width: "100%",
          paddingTop: spec.edge === "top" ? y + 2 : 0,
        }}
      >
        <Body theme={theme} ns={ns} spec={spec} />
      </nav>
    </NavStage>
  );
}

function Body({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
}) {
  switch (spec.pattern) {
    case "numbers":
      return <Numbers theme={theme} ns={ns} spec={spec} />;

    case "prev-next":
      return (
        <>
          <Arrow theme={theme} ns={ns} spec={spec} direction="previous" />
          <Readout theme={theme} ns={ns}>
            {SAMPLE.ofLabel}
          </Readout>
          <Arrow theme={theme} ns={ns} spec={spec} direction="next" />
        </>
      );

    case "load-more":
      return <LoadMore theme={theme} ns={ns} spec={spec} />;

    case "infinite":
      return <Infinite theme={theme} ns={ns} />;

    case "table":
      return <TableFooter theme={theme} ns={ns} spec={spec} />;

    case "jump":
      return <Jump theme={theme} ns={ns} spec={spec} />;

    case "dots":
      return <Dots theme={theme} ns={ns} spec={spec} />;

    case "links":
      return (
        <>
          <Arrow theme={theme} ns={ns} spec={spec} direction="previous" plain />
          <Arrow theme={theme} ns={ns} spec={spec} direction="next" plain />
        </>
      );
  }
}

/** A number or an arrow, drawn the way the variant's `control` asks for. */
function Cell({
  theme,
  ns,
  spec,
  children,
  active = false,
  label,
  index = 0,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
  children: ReactNode;
  active?: boolean;
  /** Accessible name where the visible content is a glyph. */
  label?: string;
  /** Position in a joined group, which decides whether it carries a divider. */
  index?: number;
}) {
  const visual = navItemVisual(theme, ns, {
    treatment: spec.active,
    active,
    radius: spec.radius,
    maxRadius: 999,
  });

  const joined = spec.control === "group";
  const outlined = spec.control === "outline";

  return (
    <span
      aria-current={active ? "page" : undefined}
      aria-label={label}
      role={label ? "img" : undefined}
      style={{
        ...visual.box,
        ...theme.type("small", LABEL_SCALE),
        display: "grid",
        placeItems: "center",
        minWidth: 20,
        height: 20,
        padding: "0 5px",
        flexShrink: 0,
        fontWeight: visual.fontWeight,
        color: visual.color,
        ...(joined
          ? {
              borderRadius: 0,
              borderLeft: index > 0 ? `1px solid ${ns.border}` : undefined,
            }
          : null),
        ...(outlined && !active
          ? { border: `${theme.borderWidth}px solid ${ns.divider}` }
          : null),
      }}
    >
      {children}
    </span>
  );
}

/** Page numbers with an arrow at each end. */
function Numbers({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
}) {
  const joined = spec.control === "group";
  const track = spec.control === "track";

  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: track ? 2 : 0,
        display: "flex",
        alignItems: "center",
        gap: joined ? 0 : 3,
        minWidth: 0,
        borderRadius: theme.radius(spec.radius, 999),
        overflow: "hidden",
        ...(track ? { backgroundColor: navSurface(theme, "sunken").background } : null),
        ...(joined
          ? { border: `${theme.borderWidth}px solid ${ns.border}` }
          : null),
      }}
    >
      <li style={{ display: "flex" }}>
        <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.previous} index={0}>
          <ChevronLeftIcon
            aria-hidden="true"
            style={{ width: 12, height: 12, color: ns.body }}
          />
        </Cell>
      </li>

      {SAMPLE.pages.map((page, index) => (
        <li key={page} style={{ display: "flex" }}>
          <Cell
            theme={theme}
            ns={ns}
            spec={spec}
            active={index === SAMPLE.activeIndex}
            index={index + 1}
          >
            {page}
          </Cell>
        </li>
      ))}

      <li style={{ display: "flex" }}>
        <Cell
          theme={theme}
          ns={ns}
          spec={spec}
          label={SAMPLE.next}
          index={SAMPLE.pages.length + 1}
        >
          <ChevronRightIcon
            aria-hidden="true"
            style={{ width: 12, height: 12, color: ns.body }}
          />
        </Cell>
      </li>
    </ul>
  );
}

/** One directional control, either a labelled button or a plain text link. */
function Arrow({
  theme,
  ns,
  spec,
  direction,
  plain = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
  direction: "previous" | "next";
  /** Drawn as a text link rather than as a button. */
  plain?: boolean;
}) {
  const previous = direction === "previous";
  const label = plain
    ? previous
      ? SAMPLE.newer
      : SAMPLE.older
    : previous
      ? SAMPLE.previous
      : SAMPLE.next;

  const Glyph = previous ? ChevronLeftIcon : ChevronRightIcon;
  const glyph = (
    <Glyph
      aria-hidden="true"
      style={{ width: 12, height: 12, flexShrink: 0 }}
    />
  );

  const style: CSSProperties = {
    ...theme.type("button", 0.86),
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    flexShrink: 0,
    color: plain ? ns.accent : ns.heading,
    ...(plain
      ? null
      : {
          padding: "3px 8px",
          borderRadius: theme.radius(spec.radius, 999),
          border: `${theme.borderWidth}px solid ${ns.divider}`,
        }),
  };

  return (
    <span style={style}>
      {previous ? glyph : null}
      {spec.labelledArrows ? label : null}
      {previous ? null : glyph}
    </span>
  );
}

/** A position or range readout. */
function Readout({
  theme,
  ns,
  children,
}: {
  theme: NavTheme;
  ns: NavSurface;
  children: ReactNode;
}) {
  return (
    <span
      style={{
        ...theme.type("small", LABEL_SCALE),
        color: ns.muted,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function LoadMore({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 5,
        width: "100%",
        minWidth: 0,
      }}
    >
      <span
        style={{
          ...theme.type("button", 0.9),
          padding: "4px 12px",
          borderRadius: theme.radius(spec.radius, 999),
          border: `${theme.borderWidth}px solid ${ns.accent}`,
          color: ns.accent,
          whiteSpace: "nowrap",
        }}
      >
        {SAMPLE.loadMore}
      </span>

      <Readout theme={theme} ns={ns}>
        {SAMPLE.loaded}
      </Readout>

      {/* How much of the set has arrived — the thing a load-more button is
          usually criticised for not saying. */}
      <span
        aria-hidden="true"
        style={{
          width: "62%",
          height: 3,
          borderRadius: 999,
          backgroundColor: withAlpha(ns.divider, 0.6),
          overflow: "hidden",
        }}
      >
        <span
          style={{
            display: "block",
            width: `${SAMPLE.loadedPercent}%`,
            height: "100%",
            backgroundColor: ns.accent,
          }}
        />
      </span>
    </div>
  );
}

function Infinite({ theme, ns }: { theme: NavTheme; ns: NavSurface }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <span
        aria-busy="true"
        style={{
          ...theme.type("small", LABEL_SCALE),
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: ns.body,
        }}
      >
        <SpinnerIcon
          className="animate-spin"
          style={{ width: 14, height: 14, color: ns.accent }}
        />
        {SAMPLE.loading}
      </span>
      <Readout theme={theme} ns={ns}>
        {SAMPLE.loaded}
      </Readout>
    </div>
  );
}

/** Page size on one edge, range and arrows on the other. */
function TableFooter({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
}) {
  return (
    <>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          minWidth: 0,
        }}
      >
        <Readout theme={theme} ns={ns}>
          {SAMPLE.pageSizeLabel}
        </Readout>
        <span
          style={{
            ...theme.type("small", LABEL_SCALE),
            display: "inline-flex",
            alignItems: "center",
            gap: 3,
            padding: "2px 5px",
            borderRadius: theme.radius(spec.radius, 8),
            border: `${theme.borderWidth}px solid ${ns.divider}`,
            color: ns.heading,
          }}
        >
          {SAMPLE.pageSize}
          <ChevronDownIcon
            aria-hidden="true"
            style={{ width: 11, height: 11, color: ns.muted }}
          />
        </span>
      </span>

      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          minWidth: 0,
        }}
      >
        <Readout theme={theme} ns={ns}>
          {SAMPLE.range}
        </Readout>
        <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.previous}>
          <ChevronLeftIcon
            aria-hidden="true"
            style={{ width: 12, height: 12, color: ns.body }}
          />
        </Cell>
        <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.next}>
          <ChevronRightIcon
            aria-hidden="true"
            style={{ width: 12, height: 12, color: ns.body }}
          />
        </Cell>
      </span>
    </>
  );
}

/** Arrows either side of a field the page number is typed into. */
function Jump({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
}) {
  return (
    <>
      <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.previous}>
        <ChevronLeftIcon
          aria-hidden="true"
          style={{ width: 12, height: 12, color: ns.body }}
        />
      </Cell>

      <Readout theme={theme} ns={ns}>
        {SAMPLE.jump}
      </Readout>

      <span
        style={{
          ...theme.type("small", LABEL_SCALE),
          display: "grid",
          placeItems: "center",
          width: 26,
          height: 20,
          borderRadius: theme.radius(spec.radius, 8),
          border: `${theme.borderWidth}px solid ${ns.border}`,
          backgroundColor: theme.tokens.surface.surface,
          color: ns.heading,
        }}
      >
        {SAMPLE.page}
      </span>

      <Readout theme={theme} ns={ns}>
        of {SAMPLE.totalPages}
      </Readout>

      <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.next}>
        <ChevronRightIcon
          aria-hidden="true"
          style={{ width: 12, height: 12, color: ns.body }}
        />
      </Cell>
    </>
  );
}

/** Dots, with the current page drawn as a bar rather than a circle. */
function Dots({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: PaginationSpec;
}) {
  return (
    <>
      <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.previous}>
        <ChevronLeftIcon
          aria-hidden="true"
          style={{ width: 12, height: 12, color: ns.body }}
        />
      </Cell>

      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          alignItems: "center",
          gap: 5,
        }}
      >
        {Array.from({ length: SAMPLE.dotCount }, (_, index) => {
          const active = index === SAMPLE.dotIndex;

          return (
            <li key={index} style={{ display: "flex" }}>
              <span
                aria-current={active ? "page" : undefined}
                aria-label={`Page ${index + 1}`}
                role="img"
                style={{
                  width: active ? 16 : 6,
                  height: 6,
                  borderRadius: 999,
                  transition: "width 150ms ease",
                  backgroundColor: active ? ns.accent : withAlpha(ns.muted, 0.35),
                }}
              />
            </li>
          );
        })}
      </ul>

      <Cell theme={theme} ns={ns} spec={spec} label={SAMPLE.next}>
        <ChevronRightIcon
          aria-hidden="true"
          style={{ width: 12, height: 12, color: ns.body }}
        />
      </Cell>
    </>
  );
}
