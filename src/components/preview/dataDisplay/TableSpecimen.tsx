import type { CSSProperties, ReactNode } from "react";
import { fieldFill } from "@/components/preview/formControlTheme";
import {
  AvatarBubble,
  BadgeChip,
  CLAMP,
  DataStage,
  MiniCheckbox,
  RowActions,
  SearchStub,
  ToolbarButton,
  dataSurface,
  panelStyle,
  rule,
  statusTokens,
  useDataTheme,
  type DataSurface,
  type DataTheme,
} from "@/components/preview/dataDisplay/chrome";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SortIcon,
} from "@/components/ui/icons";
import {
  DATA_SAMPLE,
  type SampleInvoice,
} from "@/features/variants/data/dataDisplay/sampleContent";
import type { TableSpec } from "@/features/variants/data/dataDisplay/tableVariants";
import { mixHex, withAlpha } from "@/lib/color";

/**
 * One table variant, drawn as a real `<table>` over the same five invoices.
 *
 * The point of this specimen is cost: a toolbar, a checkbox column and a trailing
 * actions column all eat the width the data needs, and the only way to judge that
 * trade is to see every capability rendered at the same size against the same
 * records. So nothing here is faked with placeholder bars — the cells hold the
 * values, and where a column runs out of room it truncates, exactly as it will in
 * the product.
 */

const SAMPLE = DATA_SAMPLE.table;

/** One column of the rendered table, assembled from the variant's spec. */
interface ColumnModel {
  key: string;
  label: string;
  align: "start" | "end";
  /**
   * Fixed width in px, for the checkbox and action gutters. Data columns leave
   * this unset and take a share of whatever those gutters have not claimed.
   */
  gutter?: number;
  /** Share of the remaining width, relative to the other data columns. */
  weight?: number;
  sortable?: boolean;
  render: (row: SampleInvoice, index: number) => ReactNode;
}

/**
 * Turns the model into `<col>` widths.
 *
 * The gutters are subtracted first and the data columns then split what is left
 * in proportion — which is the only way a checkbox column and an actions column
 * can be added without silently starving the client name of every pixel it had.
 */
function columnWidths(columns: ColumnModel[]): string[] {
  const gutters = columns.reduce((total, column) => total + (column.gutter ?? 0), 0);
  const weight = columns.reduce((total, column) => total + (column.weight ?? 0), 0);

  return columns.map((column) => {
    if (column.gutter) return `${column.gutter}px`;

    const share = (column.weight ?? 0) / weight;

    return `calc((100% - ${gutters}px) * ${share.toFixed(4)})`;
  });
}

export function TableSpecimen({ spec }: { spec: TableSpec }) {
  const theme = useDataTheme();
  const ns = dataSurface(theme, spec.tone ?? "surface");
  const rows = SAMPLE.rows.slice(0, spec.rowCount ?? 4);
  const columns = buildColumns(theme, ns, spec);
  const widths = columnWidths(columns);
  const toolbar = spec.toolbar ?? "none";

  const body = (
    <div
      style={{
        ...panelStyle(theme, {
          tone: spec.tone,
          radius: spec.radius,
          shadow: spec.shadow,
          bordered: spec.bordered !== false,
        }),
        width: "100%",
      }}
    >
      {toolbar === "none" ? null : (
        <Toolbar theme={theme} ns={ns} spec={spec} />
      )}
      {spec.select ? <SelectionBar theme={theme} ns={ns} /> : null}

      <ScrollHint theme={theme} active={spec.stickyHeader === true}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}
        >
          <caption
            style={{
              // The caption names the data for assistive technology without
              // spending any of the card's very limited height on it.
              position: "absolute",
              width: 1,
              height: 1,
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
              whiteSpace: "nowrap",
            }}
          >
            {SAMPLE.caption}
          </caption>

          <colgroup>
            {columns.map((column, index) => (
              <col key={column.key} style={{ width: widths[index] }} />
            ))}
          </colgroup>

          {spec.header === "none" ? null : (
            <HeaderRow theme={theme} ns={ns} spec={spec} columns={columns} />
          )}

          <tbody>
            {rows.map((row, index) => (
              <BodyRow
                key={row.invoice}
                theme={theme}
                ns={ns}
                spec={spec}
                columns={columns}
                row={row}
                index={index}
                lastRow={index === rows.length - 1}
              />
            ))}
          </tbody>
        </table>
      </ScrollHint>

      {spec.footer && spec.footer !== "none" ? (
        <Footer theme={theme} ns={ns} spec={spec} />
      ) : null}
    </div>
  );

  return (
    <DataStage theme={theme} minHeight="7.5rem">
      {body}
    </DataStage>
  );
}

/* --------------------------------------------------------------- columns */

/**
 * The column model. Selection and actions are columns like any other, which is
 * the honest way to show what they cost: they push the data columns narrower in
 * exactly the same way they will on a real screen.
 */
function buildColumns(
  theme: DataTheme,
  ns: DataSurface,
  spec: TableSpec,
): ColumnModel[] {
  const columns: ColumnModel[] = [];
  const showStatus = spec.status && spec.status !== "none";

  if (spec.select) {
    columns.push({
      key: "select",
      label: "",
      align: "start",
      gutter: 24,
      render: (_row, index) => (
        <MiniCheckbox theme={theme} checked={index === SAMPLE.activeIndex} />
      ),
    });
  }

  columns.push({
    key: "invoice",
    label: "Invoice",
    align: "start",
    weight: 27,
    sortable: true,
    render: (row) => (
      <span
        style={{
          ...theme.type("small", 0.95),
          fontWeight: 600,
          color: ns.heading,
          display: "block",
          ...CLAMP,
        }}
      >
        {row.invoice}
      </span>
    ),
  });

  columns.push({
    key: "client",
    label: "Client",
    align: "start",
    weight: 30,
    sortable: true,
    render: (row) => (
      <span style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}>
        {spec.secondaryLine ? (
          <AvatarBubble
            theme={theme}
            person={{ initials: row.initials, name: row.client, online: false }}
            size={18}
            onSurface={ns.background}
          />
        ) : null}
        <span style={{ minWidth: 0 }}>
          <span
            style={{
              ...theme.type("small", 0.95),
              color: ns.body,
              display: "block",
              ...CLAMP,
            }}
          >
            {row.client}
          </span>
          {spec.secondaryLine ? (
            <span
              style={{
                ...theme.type("small", 0.82),
                color: ns.muted,
                display: "block",
                ...CLAMP,
              }}
            >
              Due {row.due}
            </span>
          ) : null}
        </span>
      </span>
    ),
  });

  if (showStatus) {
    columns.push({
      key: "status",
      label: "Status",
      align: "start",
      weight: 19,
      render: (row) =>
        spec.status === "text" ? (
          <span
            style={{
              ...theme.type("small", 0.92),
              fontWeight: 600,
              color: statusTokens(theme, row.tone).onSoft,
              display: "block",
              ...CLAMP,
            }}
          >
            {row.status}
          </span>
        ) : (
          <BadgeChip
            theme={theme}
            label={row.status}
            tone={row.tone}
            spec={{ fill: "soft", shape: "pill", size: "micro" }}
            onSurface={ns.background}
          />
        ),
    });
  }

  columns.push({
    key: "amount",
    label: "Amount",
    align: "end",
    weight: 24,
    sortable: true,
    render: (row) => (
      <span
        style={{
          ...theme.type("small", 0.95),
          fontWeight: 600,
          color: ns.heading,
          display: "block",
          textAlign: "end",
          fontVariantNumeric: "tabular-nums",
          ...CLAMP,
        }}
      >
        {row.amount}
      </span>
    ),
  });

  if (spec.actions && spec.actions !== "none") {
    columns.push({
      key: "actions",
      label: "",
      align: "end",
      ...(spec.actions === "link"
        ? { weight: 16 }
        : { gutter: spec.actions === "icons" ? 48 : 26 }),
      render: () => (
        <span style={{ display: "flex", justifyContent: "flex-end" }}>
          <RowActions
            theme={theme}
            kind={spec.actions ?? "none"}
            label={SAMPLE.actionLink}
            color={ns.muted}
          />
        </span>
      ),
    });
  }

  return columns;
}

/* ------------------------------------------------------------------- rows */

/** Cell padding, derived from the variant's density (or the project's). */
function cellPadding(theme: DataTheme, spec: TableSpec): CSSProperties {
  const { y, x } = theme.density(spec.density);

  return { padding: `${Math.max(3, y - 2)}px ${Math.max(4, Math.round(x * 0.6))}px` };
}

function HeaderRow({
  theme,
  ns,
  spec,
  columns,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: TableSpec;
  columns: ColumnModel[];
}) {
  const inverted = spec.header === "inverted";
  const headerNs = inverted ? dataSurface(theme, "inverted") : ns;
  const sort = spec.sort ?? "none";

  const background = inverted
    ? headerNs.background
    : spec.header === "tinted"
      ? fieldFill(theme.tokens, 0.5)
      : "transparent";

  return (
    <thead>
      <tr
        style={{
          backgroundColor: background,
          // A sticky header only reads as sticky when it casts a shadow over the
          // rows it is covering, so that is drawn rather than described.
          boxShadow: spec.stickyHeader
            ? `0 2px 4px -2px ${withAlpha(ns.heading, 0.28)}`
            : undefined,
        }}
      >
        {columns.map((column, index) => {
          const active = column.key === SAMPLE.sortColumn;
          const sortable = sort !== "none" && column.sortable === true;

          return (
            <th
              key={column.key}
              scope="col"
              aria-sort={
                sortable && active
                  ? SAMPLE.sortDirection === "asc"
                    ? "ascending"
                    : "descending"
                  : undefined
              }
              style={{
                ...cellPadding(theme, spec),
                position: "relative",
                textAlign: column.align === "end" ? "end" : "start",
                verticalAlign: "middle",
                borderBottom:
                  spec.header === "plain" ? undefined : rule(theme, headerNs.border),
                borderRight:
                  spec.lines === "all" && index < columns.length - 1
                    ? rule(theme, headerNs.border)
                    : undefined,
                ...pinnedCell(ns, spec, column, index),
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 3,
                  minWidth: 0,
                  justifyContent: column.align === "end" ? "flex-end" : "flex-start",
                  width: "100%",
                }}
              >
                <span
                  style={{
                    ...theme.type("label", 1.05),
                    color:
                      sortable && active ? headerNs.heading : headerNs.muted,
                    fontWeight: sortable && active ? 700 : 600,
                    ...CLAMP,
                  }}
                >
                  {column.label}
                </span>
                {sortable ? (
                  <SortMarker
                    active={active}
                    color={active ? headerNs.accent : headerNs.muted}
                    // "active" mode marks only the sorted column, so nothing
                    // invites a click on the others.
                    hidden={sort === "active" && !active}
                  />
                ) : null}
              </span>

              {spec.resizable && index < columns.length - 1 ? (
                <ResizeHandle theme={theme} color={headerNs.divider} />
              ) : null}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}

function BodyRow({
  theme,
  ns,
  spec,
  columns,
  row,
  index,
  lastRow,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: TableSpec;
  columns: ColumnModel[];
  row: SampleInvoice;
  index: number;
  lastRow: boolean;
}) {
  const current = index === SAMPLE.activeIndex;
  const striped = spec.stripe === "rows" && index % 2 === 1;
  const highlighted = (spec.hover === true || spec.select === true) && current;

  const background = highlighted
    ? mixHex(theme.tokens.roles.primary.soft, ns.background, 0.35)
    : striped
      ? fieldFill(theme.tokens, 0.3)
      : "transparent";

  return (
    <tr
      aria-selected={spec.select ? current : undefined}
      style={{ backgroundColor: background }}
    >
      {columns.map((column, columnIndex) => (
        <td
          key={column.key}
          style={{
            ...cellPadding(theme, spec),
            verticalAlign: "middle",
            textAlign: column.align === "end" ? "end" : "start",
            borderBottom:
              (spec.lines === "rows" || spec.lines === "all") && !lastRow
                ? rule(theme, ns.border)
                : undefined,
            borderRight:
              spec.lines === "all" && columnIndex < columns.length - 1
                ? rule(theme, ns.border)
                : undefined,
            backgroundColor:
              spec.stripe === "columns" && columnIndex % 2 === 1
                ? fieldFill(theme.tokens, 0.24)
                : undefined,
            ...pinnedCell(ns, spec, column, columnIndex),
          }}
        >
          {column.render(row, index)}
        </td>
      ))}
    </tr>
  );
}

/**
 * A pinned column keeps its own fill and casts a shadow over the columns that
 * scroll under it — without both, "pinned" is invisible in a still image.
 */
function pinnedCell(
  ns: DataSurface,
  spec: TableSpec,
  column: ColumnModel,
  index: number,
): CSSProperties {
  if (!spec.pinnedFirstColumn) return {};

  // The first *data* column is the one that pins; a checkbox gutter pins with it.
  const pinned = index === 0 || (spec.select === true && index === 1);

  if (!pinned) return {};

  return {
    boxShadow:
      column.key === "select"
        ? undefined
        : `4px 0 5px -4px ${withAlpha(ns.heading, 0.45)}`,
  };
}

function SortMarker({
  active,
  color,
  hidden,
}: {
  active: boolean;
  color: string;
  hidden: boolean;
}) {
  if (hidden) return null;

  const style = { width: 10, height: 10, color, flexShrink: 0 };

  if (!active) return <SortIcon style={{ ...style, opacity: 0.7 }} />;

  return SAMPLE.sortDirection === "asc" ? (
    <ArrowUpIcon style={style} />
  ) : (
    <ArrowDownIcon style={style} />
  );
}

/** The grip a resizable column is dragged by. */
function ResizeHandle({ theme, color }: { theme: DataTheme; color: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "22%",
        bottom: "22%",
        right: -1,
        width: theme.borderWidth + 1,
        borderRadius: 999,
        backgroundColor: color,
      }}
    />
  );
}

/* --------------------------------------------------- toolbar, bars, footer */

function Toolbar({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: TableSpec;
}) {
  const full = spec.toolbar === "full";
  const showFilters = spec.toolbar === "filters" || full;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 5,
        padding: "6px 7px",
        borderBottom: rule(theme, ns.border),
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}>
        <SearchStub theme={theme} placeholder={SAMPLE.search} compact />
        {full ? (
          <>
            <ToolbarButton theme={theme} label={SAMPLE.columnsButton} icon="columns" />
            <ToolbarButton theme={theme} label={SAMPLE.exportButton} icon="export" />
          </>
        ) : null}
      </div>

      {showFilters ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          {SAMPLE.filters.map((filter, index) => (
            <BadgeChip
              key={filter}
              theme={theme}
              label={filter}
              tone={index === 0 ? "primary" : "neutral"}
              spec={{
                fill: "outline",
                shape: "pill",
                size: "micro",
                removable: true,
              }}
              onSurface={ns.background}
            />
          ))}
          <span
            style={{
              ...theme.type("small", 0.84),
              color: ns.accent,
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {SAMPLE.addFilter}
          </span>
        </div>
      ) : null}
    </div>
  );
}

/** What a selectable table shows once a row is ticked. */
function SelectionBar({ theme, ns }: { theme: DataTheme; ns: DataSurface }) {
  const { roles } = theme.tokens;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 6,
        padding: "4px 7px",
        backgroundColor: roles.primary.soft,
        borderBottom: rule(theme, ns.border),
      }}
    >
      <span
        style={{
          ...theme.type("small", 0.9),
          fontWeight: 600,
          color: roles.primary.onSoft,
          ...CLAMP,
        }}
      >
        {SAMPLE.selectedCount}
      </span>
      <span
        style={{
          ...theme.type("small", 0.88),
          fontWeight: 600,
          color: roles.primary.onSoft,
          flexShrink: 0,
          textDecoration: "underline",
        }}
      >
        {SAMPLE.bulkAction}
      </span>
    </div>
  );
}

function Footer({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: TableSpec;
}) {
  const paged = spec.footer === "pagination";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 6,
        padding: "5px 7px",
        borderTop: rule(theme, ns.border),
      }}
    >
      <span
        style={{ ...theme.type("small", 0.86), color: ns.muted, ...CLAMP }}
      >
        {paged ? SAMPLE.range : SAMPLE.total}
      </span>

      {paged ? (
        <span
          style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}
        >
          <span style={{ ...theme.type("small", 0.86), color: ns.muted }}>
            {SAMPLE.rowsPerPage}
          </span>
          <ChevronLeftIcon
            style={{ width: 11, height: 11, color: ns.muted }}
          />
          <ChevronRightIcon
            style={{ width: 11, height: 11, color: ns.heading }}
          />
        </span>
      ) : null}
    </div>
  );
}

/**
 * Clips the body and fades its last row, which is how a table with a sticky
 * header actually looks: more records below, the header staying put.
 */
function ScrollHint({
  theme,
  active,
  children,
}: {
  theme: DataTheme;
  active: boolean;
  children: ReactNode;
}) {
  if (!active) return <>{children}</>;

  const { surface } = theme.tokens;

  return (
    <div style={{ position: "relative", maxHeight: 92, overflow: "hidden" }}>
      {children}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "auto 0 0 0",
          height: 18,
          background: `linear-gradient(to bottom, ${withAlpha(surface.surface, 0)}, ${surface.surface})`,
        }}
      />
    </div>
  );
}
