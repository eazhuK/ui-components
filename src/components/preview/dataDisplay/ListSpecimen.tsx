import type { CSSProperties } from "react";
import { fieldFill } from "@/components/preview/formControlTheme";
import {
  AvatarBubble,
  BadgeChip,
  CLAMP,
  DataStage,
  Glyph,
  MiniCheckbox,
  RowActions,
  dataSurface,
  panelStyle,
  rule,
  statusTokens,
  useDataTheme,
  type DataSurface,
  type DataTheme,
} from "@/components/preview/dataDisplay/chrome";
import { ChevronRightIcon } from "@/components/ui/icons";
import { DATA_SAMPLE } from "@/features/variants/data/dataDisplay/sampleContent";
import type { ListSpec } from "@/features/variants/data/dataDisplay/listVariants";
import type {
  DataIconKey,
  StatusTone,
} from "@/features/variants/data/dataDisplay/types";
import { mixHex } from "@/lib/color";

/**
 * One list variant, always over the same three invoices.
 *
 * The leading element is the decision that costs the most horizontal room and
 * buys the most scanning speed, so every variant draws it at full size rather
 * than as a placeholder square — an avatar that crowds the title here will crowd
 * it in the product too.
 */

const SAMPLE = DATA_SAMPLE.list;

/**
 * What a row needs, structurally rather than derived from one sample entry — the
 * grouped variant draws a record from a second group, and both have to satisfy
 * the same shape.
 */
interface ListRow {
  title: string;
  secondary: string;
  value: string;
  status: string;
  tone: StatusTone;
  initials: string;
  icon: DataIconKey;
  checked: boolean;
}

export function ListSpecimen({ spec }: { spec: ListSpec }) {
  const theme = useDataTheme();
  const ns = dataSurface(theme, "surface");
  const asCards = spec.container === "cards";
  const rows = spec.grouped ? SAMPLE.items.slice(0, 2) : SAMPLE.items;

  const list = (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: asCards ? 5 : 0,
        minWidth: 0,
      }}
    >
      {/* Headings are list items too, so a grouped list stays one list rather
          than a stack of lists with headings loose between them. */}
      {spec.grouped ? (
        <GroupHeading theme={theme} ns={ns} label={SAMPLE.groups[0]} first />
      ) : null}

      {rows.map((row, index) => (
        <Row
          key={row.title}
          theme={theme}
          ns={ns}
          spec={spec}
          row={row}
          index={index}
          last={index === rows.length - 1 && !spec.grouped}
        />
      ))}

      {spec.grouped ? (
        <>
          <GroupHeading theme={theme} ns={ns} label={SAMPLE.groups[1]} />
          <Row
            theme={theme}
            ns={ns}
            spec={spec}
            row={SAMPLE.trailing}
            index={rows.length}
            last
          />
        </>
      ) : null}
    </ul>
  );

  return (
    <DataStage theme={theme} minHeight="7.5rem">
      <div style={containerStyle(theme, spec)}>{list}</div>
    </DataStage>
  );
}

/** The frame the rows sit in — panel, tinted well, or nothing at all. */
function containerStyle(theme: DataTheme, spec: ListSpec): CSSProperties {
  const base: CSSProperties = { width: "100%", minWidth: 0 };

  if (spec.container === "card") {
    return {
      ...base,
      ...panelStyle(theme, { radius: spec.radius, shadow: spec.shadow }),
    };
  }

  if (spec.container === "inset") {
    return {
      ...base,
      backgroundColor: fieldFill(theme.tokens, 0.45),
      borderRadius: theme.radius(spec.radius, 12),
      padding: 4,
    };
  }

  return base;
}

function GroupHeading({
  theme,
  ns,
  label,
  first = false,
}: {
  theme: DataTheme;
  ns: DataSurface;
  label: string;
  first?: boolean;
}) {
  return (
    <li
      style={{
        ...theme.type("label", 1),
        color: ns.muted,
        listStyle: "none",
        padding: first ? "0 0 4px" : "8px 0 4px",
      }}
    >
      {label}
    </li>
  );
}

function Row({
  theme,
  ns,
  spec,
  row,
  index,
  last,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: ListSpec;
  row: ListRow;
  index: number;
  last: boolean;
}) {
  const { y, x } = theme.density(spec.density);
  const current = index === SAMPLE.activeIndex;
  const asCards = spec.container === "cards";
  const twoLine = (spec.lines ?? 2) === 2;
  const gap = Math.max(6, Math.round(x * 0.7));
  const padY = Math.max(4, y - 1);

  const divider = spec.divider ?? "none";
  const ruled = divider !== "none" && !last && !asCards;
  /**
   * An inset divider is drawn on the *content* rather than on the row, which is
   * the only way to make it start under the text without shifting the row — and
   * it is why the two divider styles are one decision here, not two layouts.
   */
  const insetRule = ruled && divider === "inset";

  const style: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap,
    minWidth: 0,
    padding: `${padY}px ${gap}px ${insetRule ? 0 : padY}px`,
    backgroundColor:
      spec.hover && current
        ? mixHex(theme.tokens.roles.primary.soft, ns.background, 0.4)
        : undefined,
    borderBottom: ruled && !insetRule ? rule(theme, ns.border) : undefined,
  };

  if (asCards) {
    Object.assign(
      style,
      panelStyle(theme, { radius: spec.radius, shadow: spec.shadow }),
      { display: "flex", alignItems: "center", gap, padding: `${padY}px ${gap}px` },
    );
  }

  return (
    <li style={style}>
      <Leading theme={theme} ns={ns} spec={spec} row={row} index={index} />

      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap,
          flex: 1,
          minWidth: 0,
          paddingBottom: insetRule ? padY : undefined,
          borderBottom: insetRule ? rule(theme, ns.border) : undefined,
        }}
      >
        <span style={{ flex: 1, minWidth: 0 }}>
          <span
            style={{
              ...theme.type("small", 1),
              fontWeight: 600,
              color: ns.heading,
              display: "block",
              ...CLAMP,
            }}
          >
            {row.title}
          </span>
          {twoLine ? (
            <span
              style={{
                ...theme.type("small", 0.86),
                color: ns.muted,
                display: "block",
                ...CLAMP,
              }}
            >
              {row.secondary}
            </span>
          ) : null}
        </span>

        <Trailing theme={theme} ns={ns} spec={spec} row={row} />
      </span>
    </li>
  );
}

function Leading({
  theme,
  ns,
  spec,
  row,
  index,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: ListSpec;
  row: ListRow;
  index: number;
}) {
  const tone = statusTokens(theme, row.tone);

  switch (spec.leading ?? "none") {
    case "avatar":
      return (
        <AvatarBubble
          theme={theme}
          person={{ initials: row.initials, name: row.title, online: true }}
          size={24}
          onSurface={ns.background}
        />
      );

    case "icon":
      return (
        <span
          style={{
            display: "grid",
            placeItems: "center",
            width: 22,
            height: 22,
            flexShrink: 0,
            borderRadius: theme.radius(spec.radius, 7),
            backgroundColor: tone.soft,
          }}
        >
          <Glyph icon={row.icon} color={tone.onSoft} size={12} />
        </span>
      );

    case "checkbox":
      return <MiniCheckbox theme={theme} checked={row.checked} />;

    case "dot":
      return (
        <span
          role="img"
          aria-label={row.status}
          style={{
            width: 7,
            height: 7,
            borderRadius: 999,
            flexShrink: 0,
            backgroundColor: tone.base,
          }}
        />
      );

    case "index":
      return (
        <span
          style={{
            ...theme.type("small", 0.88),
            width: 14,
            flexShrink: 0,
            fontWeight: 700,
            color: ns.muted,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {index + 1}
        </span>
      );

    case "none":
      return null;
  }
}

function Trailing({
  theme,
  ns,
  spec,
  row,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: ListSpec;
  row: ListRow;
}) {
  if (spec.actions && spec.actions !== "none") {
    return (
      <RowActions
        theme={theme}
        kind={spec.actions}
        label={SAMPLE.action}
        color={ns.muted}
      />
    );
  }

  switch (spec.trailing ?? "none") {
    case "value":
      return (
        <span
          style={{
            ...theme.type("small", 0.98),
            fontWeight: 600,
            color: ns.heading,
            flexShrink: 0,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {row.value}
        </span>
      );

    case "badge":
      return (
        <BadgeChip
          theme={theme}
          label={row.status}
          tone={row.tone}
          spec={{ fill: "soft", shape: "pill", size: "micro" }}
          onSurface={ns.background}
        />
      );

    case "chevron":
      return (
        <ChevronRightIcon
          style={{ width: 12, height: 12, color: ns.muted, flexShrink: 0 }}
        />
      );

    case "actions":
      return (
        <RowActions theme={theme} kind="icons" color={ns.muted} />
      );

    case "none":
      return null;
  }
}
