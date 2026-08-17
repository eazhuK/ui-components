import type { CSSProperties, ReactNode } from "react";
import {
  FieldGlyph,
  SpecimenStage,
  ValueRow,
  fieldBoxStyle,
  fieldPadding,
} from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import {
  ChevronDownIcon,
  CloseIcon,
  SearchIcon,
} from "@/components/ui/icons";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import type { SearchSpec } from "@/features/variants/data/formControls/searchVariants";
import { withAlpha } from "@/lib/color";

/**
 * One search variant. Every card shows the same query already typed, because a
 * search bar's real design problems — the clear control, the result list, the
 * chips — only appear once there is something in it.
 */
export function SearchSpecimen({ spec }: { spec: SearchSpec }) {
  const theme = useFormControlTheme();

  if (spec.pattern === "collapsed") {
    return (
      <SpecimenStage theme={theme} align="center">
        <CollapsedTrigger theme={theme} spec={spec} />
      </SpecimenStage>
    );
  }

  if (spec.pattern === "attached-button") {
    return (
      <SpecimenStage theme={theme}>
        <AttachedButton theme={theme} spec={spec} />
      </SpecimenStage>
    );
  }

  return (
    <SpecimenStage theme={theme}>
      <Box theme={theme} spec={spec} padded={spec.pattern !== "scope"}>
        {spec.pattern === "scope" ? (
          <span style={{ display: "flex", alignItems: "stretch" }}>
            <Scope theme={theme} spec={spec} />
            <span style={{ ...fieldPadding(theme, spec), flex: 1, minWidth: 0 }}>
              <QueryRow theme={theme} spec={spec} />
            </span>
          </span>
        ) : (
          <QueryRow theme={theme} spec={spec} />
        )}
      </Box>

      {spec.pattern === "suggestions" ? (
        <Suggestions theme={theme} spec={spec} />
      ) : null}

      {spec.pattern === "filters" ? <FilterChips theme={theme} spec={spec} /> : null}
    </SpecimenStage>
  );
}

function Box({
  theme,
  spec,
  padded,
  children,
  style,
}: {
  theme: FormControlTheme;
  spec: SearchSpec;
  padded: boolean;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        ...fieldBoxStyle(theme, spec),
        ...(padded ? fieldPadding(theme, spec) : { padding: 0 }),
        ...(spec.shadow ? { boxShadow: theme.shadow(spec.shadow) } : null),
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function QueryRow({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: SearchSpec;
}) {
  const sample = FORM_SAMPLE.search;
  const icon = <FieldGlyph theme={theme} icon={SearchIcon} size={15} />;

  return (
    <ValueRow
      theme={theme}
      value={sample.query}
      leading={spec.iconSide === "leading" ? icon : null}
      trailing={
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {spec.pattern === "command" ? (
            <Shortcut theme={theme}>{sample.shortcut}</Shortcut>
          ) : null}
          {spec.clearable ? (
            <FieldGlyph theme={theme} icon={CloseIcon} size={13} />
          ) : null}
          {spec.iconSide === "trailing" ? icon : null}
        </span>
      }
    />
  );
}

function Shortcut({
  theme,
  children,
}: {
  theme: FormControlTheme;
  children: ReactNode;
}) {
  const { surface } = theme.tokens;

  return (
    <span
      style={{
        ...theme.type("small", 0.9),
        padding: "1px 5px",
        borderRadius: 4,
        border: `1px solid ${surface.border}`,
        backgroundColor: surface.surface,
        color: surface.muted,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

/** The scope menu fused to the leading edge of the field. */
function Scope({ theme, spec }: { theme: FormControlTheme; spec: SearchSpec }) {
  const { surface } = theme.tokens;

  return (
    <span
      style={{
        ...fieldPadding(theme, spec),
        ...theme.type("small"),
        display: "flex",
        alignItems: "center",
        gap: 4,
        flexShrink: 0,
        color: surface.body,
        backgroundColor: withAlpha(surface.border, 0.35),
        borderRight: `1px solid ${surface.border}`,
        whiteSpace: "nowrap",
      }}
    >
      {FORM_SAMPLE.search.scope}
      <ChevronDownIcon style={{ width: 12, height: 12 }} />
    </span>
  );
}

function AttachedButton({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: SearchSpec;
}) {
  const { roles } = theme.tokens;
  const radius = theme.radius(spec.radius, 999);
  const { y, x } = theme.density(spec.density);

  return (
    <span style={{ display: "flex", alignItems: "stretch" }}>
      <Box
        theme={theme}
        spec={spec}
        padded
        style={{
          flex: 1,
          minWidth: 0,
          borderRadius: `${radius}px 0 0 ${radius}px`,
          borderRight: "none",
        }}
      >
        <QueryRow theme={theme} spec={spec} />
      </Box>

      <span
        style={{
          ...theme.type("button", 0.95),
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: `${y}px ${Math.round(x * 1.4)}px`,
          borderRadius: `0 ${radius}px ${radius}px 0`,
          backgroundColor: roles.primary.base,
          color: roles.primary.on,
          whiteSpace: "nowrap",
        }}
      >
        <SearchIcon style={{ width: 14, height: 14 }} />
        Search
      </span>
    </span>
  );
}

function CollapsedTrigger({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: SearchSpec;
}) {
  const { surface } = theme.tokens;

  return (
    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span
        style={{
          ...fieldBoxStyle(theme, spec),
          display: "grid",
          placeItems: "center",
          width: 34,
          height: 34,
          color: surface.body,
        }}
      >
        <SearchIcon style={{ width: 16, height: 16 }} />
      </span>
      <span style={{ ...theme.type("small"), color: surface.muted }}>
        {FORM_SAMPLE.search.placeholder}
      </span>
    </span>
  );
}

/** Live results, drawn under the field rather than over it — see `SelectSpecimen`. */
function Suggestions({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: SearchSpec;
}) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.search;

  return (
    <div
      style={{
        marginTop: 5,
        borderRadius: theme.radius(spec.radius, 12),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        backgroundColor: surface.surface,
        boxShadow: theme.shadow("raised"),
        overflow: "hidden",
      }}
    >
      {sample.results.map((result, index) => (
        <span
          key={result}
          style={{
            ...theme.type("paragraph"),
            display: "block",
            padding: "5px 10px",
            color: surface.body,
            backgroundColor: index === 0 ? roles.primary.soft : "transparent",
            borderTop: index > 0 ? `1px solid ${surface.border}` : undefined,
          }}
        >
          {/* The matched fragment is emphasised so the ranking is explicable. */}
          <b style={{ color: surface.heading }}>{sample.query}</b>
          {result.slice(sample.query.length)}
        </span>
      ))}
    </div>
  );
}

function FilterChips({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: SearchSpec;
}) {
  const { roles, surface } = theme.tokens;

  return (
    <span style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 6 }}>
      {FORM_SAMPLE.search.filters.map((filter) => (
        <span
          key={filter}
          style={{
            ...theme.type("small", 0.95),
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 8px",
            borderRadius: theme.radius(spec.radius, 999),
            backgroundColor: roles.primary.soft,
            color: roles.primary.onSoft,
            whiteSpace: "nowrap",
          }}
        >
          {filter}
          <CloseIcon style={{ width: 11, height: 11, color: surface.muted }} />
        </span>
      ))}
    </span>
  );
}
