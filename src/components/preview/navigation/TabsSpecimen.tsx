import type { CSSProperties } from "react";
import {
  NavItemBody,
  NavStage,
  navItemVisual,
  navSurface,
  useNavTheme,
  type NavSurface,
  type NavTheme,
} from "@/components/preview/navigation/chrome";
import { ChevronRightIcon } from "@/components/ui/icons";
import { NAV_SAMPLE } from "@/features/variants/data/navigation/sampleContent";
import type { TabsSpec } from "@/features/variants/data/navigation/tabsVariants";
import type { NavIconKey } from "@/features/variants/data/navigation/types";
import { withAlpha } from "@/lib/color";

/**
 * One tabs variant, always drawn with its panel. A tab strip on its own says
 * nothing about the decision being made here — whether the strip visibly owns
 * the content beneath it is the whole question.
 */

const SAMPLE = NAV_SAMPLE.tabs;
const LABEL_SCALE = 0.86;

interface Tab {
  label: string;
  icon: NavIconKey;
  count: string;
}

const TABS: Tab[] = [...SAMPLE.items];

/** The tabs that only exist to make the scrollable variant actually overflow. */
const OVERFLOW: Tab[] = SAMPLE.overflow.map((label) => ({
  label,
  icon: "settings",
  count: "",
}));

export function TabsSpecimen({ spec }: { spec: TabsSpec }) {
  const theme = useNavTheme();
  const ns = navSurface(theme, "surface");
  const radius = theme.radius(spec.radius, 12);
  const enclosed = spec.pattern === "enclosed";

  const panel = (
    <div
      style={{
        ...theme.type("small", 0.98),
        color: ns.body,
        backgroundColor: ns.background,
        border: `${theme.borderWidth}px solid ${ns.border}`,
        padding: "8px 10px",
        minWidth: 0,
        ...(enclosed
          ? { borderTop: "none", borderRadius: `0 0 ${radius}px ${radius}px` }
          : { borderRadius: radius }),
      }}
    >
      {SAMPLE.panel}
    </div>
  );

  if (spec.pattern === "vertical") {
    return (
      <NavStage theme={theme} minHeight="6.5rem">
        <div style={{ display: "flex", gap: 8, minWidth: 0, width: "100%" }}>
          <Strip theme={theme} ns={ns} spec={spec} tabs={TABS} vertical />
          <div style={{ flex: 1, minWidth: 0 }}>{panel}</div>
        </div>
      </NavStage>
    );
  }

  return (
    <NavStage theme={theme} minHeight="6.5rem">
      <div style={{ width: "100%", minWidth: 0 }}>
        {spec.pattern === "scrollable" ? (
          <ScrollableStrip theme={theme} ns={ns} spec={spec} />
        ) : (
          <Strip
            theme={theme}
            ns={ns}
            spec={spec}
            tabs={TABS}
            gap={enclosed ? 2 : spec.track ? 2 : 4}
          />
        )}
        <div style={{ marginTop: enclosed ? 0 : 6 }}>{panel}</div>
      </div>
    </NavStage>
  );
}

/** The strip itself: a list, optionally inside a track or above a rule. */
function Strip({
  theme,
  ns,
  spec,
  tabs,
  gap = 4,
  vertical = false,
  scroll = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: TabsSpec;
  tabs: Tab[];
  gap?: number;
  vertical?: boolean;
  /** Lets the strip run wider than its container instead of squeezing labels. */
  scroll?: boolean;
}) {
  const enclosed = spec.pattern === "enclosed";
  const track = spec.track
    ? {
        backgroundColor: navSurface(theme, spec.tone).background,
        padding: 2,
        borderRadius: theme.radius(spec.radius, 999),
      }
    : null;

  return (
    <ul
      // Described as a group rather than given tab roles: these previews are
      // illustrations of a pattern, and a role="tab" nobody can focus would
      // promise a keyboard behaviour that is not there.
      role="group"
      aria-label="Tabs"
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: vertical ? "stretch" : "flex-end",
        gap: vertical ? 1 : gap,
        minWidth: 0,
        width: vertical ? 92 : scroll ? "max-content" : "100%",
        flexShrink: vertical ? 0 : 1,
        ...track,
        ...(spec.rail && !enclosed
          ? { borderBottom: `${theme.borderWidth}px solid ${ns.divider}` }
          : null),
        ...(enclosed
          ? {
              borderBottom: `${theme.borderWidth}px solid ${ns.border}`,
              padding: "0 6px",
            }
          : null),
      }}
    >
      {tabs.map((tab, index) => (
        <TabItem
          key={tab.label}
          theme={theme}
          ns={ns}
          spec={spec}
          tab={tab}
          active={index === SAMPLE.activeIndex}
          vertical={vertical}
          noShrink={scroll}
        />
      ))}
    </ul>
  );
}

function TabItem({
  theme,
  ns,
  spec,
  tab,
  active,
  vertical,
  noShrink = false,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: TabsSpec;
  tab: Tab;
  active: boolean;
  vertical: boolean;
  noShrink?: boolean;
}) {
  const { y, x } = theme.density(spec.density);
  const visual = navItemVisual(theme, ns, {
    treatment: spec.active,
    active,
    radius: spec.radius,
    maxRadius: spec.track ? 999 : 8,
  });

  return (
    <li
      style={{
        minWidth: 0,
        display: "flex",
        flex: spec.fullWidth || vertical ? 1 : undefined,
        flexShrink: noShrink ? 0 : undefined,
      }}
    >
      <span
        aria-current={active ? "page" : undefined}
        style={{
          ...visual.box,
          ...folderChrome(theme, ns, spec, active),
          display: "flex",
          flex: 1,
          minWidth: 0,
          alignItems: "center",
          justifyContent:
            spec.fullWidth || spec.stacked ? "center" : vertical ? "flex-start" : "center",
          padding: `${Math.max(4, y - 1)}px ${Math.round(x * 0.75)}px`,
        }}
      >
        <NavItemBody
          theme={theme}
          ns={ns}
          visual={visual}
          label={tab.label}
          icon={spec.icons ? tab.icon : undefined}
          count={spec.counts ? tab.count : undefined}
          layout={spec.stacked ? "stack" : "row"}
          iconSize={spec.stacked ? 15 : 13}
          scale={LABEL_SCALE}
        />
      </span>
    </li>
  );
}

/**
 * The folder frame: the active tab keeps the panel's fill and breaks its top
 * rule, which is what makes a folder tab read as continuous with its panel.
 */
function folderChrome(
  theme: NavTheme,
  ns: NavSurface,
  spec: TabsSpec,
  active: boolean,
): CSSProperties {
  if (spec.pattern !== "enclosed") return {};

  const width = theme.borderWidth;
  const radius = theme.radius(spec.radius, 8);

  if (!active) {
    return { border: `${width}px solid transparent` };
  }

  return {
    backgroundColor: ns.background,
    border: `${width}px solid ${ns.border}`,
    borderBottomColor: ns.background,
    borderRadius: `${radius}px ${radius}px 0 0`,
    marginBottom: -width,
  };
}

/** More tabs than fit, faded at the trailing edge with a control to reach them. */
function ScrollableStrip({
  theme,
  ns,
  spec,
}: {
  theme: NavTheme;
  ns: NavSurface;
  spec: TabsSpec;
}) {
  const { surface } = theme.tokens;

  return (
    <div style={{ display: "flex", alignItems: "stretch", minWidth: 0 }}>
      <div style={{ position: "relative", flex: 1, minWidth: 0, overflow: "hidden" }}>
        <Strip
          theme={theme}
          ns={ns}
          spec={spec}
          tabs={[...TABS, ...OVERFLOW]}
          gap={4}
          scroll
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0 0 1px auto",
            width: 26,
            right: 0,
            background: `linear-gradient(to right, ${withAlpha(surface.canvas, 0)}, ${surface.canvas})`,
          }}
        />
      </div>
      <span
        aria-hidden="true"
        style={{
          display: "grid",
          placeItems: "center",
          width: 20,
          flexShrink: 0,
          color: ns.body,
          borderBottom: `${theme.borderWidth}px solid ${ns.divider}`,
        }}
      >
        <ChevronRightIcon style={{ width: 13, height: 13 }} />
      </span>
    </div>
  );
}
