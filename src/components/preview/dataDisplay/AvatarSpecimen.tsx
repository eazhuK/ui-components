import {
  AvatarBubble,
  CLAMP,
  DataStage,
  dataSurface,
  useDataTheme,
  type DataSurface,
  type DataTheme,
} from "@/components/preview/dataDisplay/chrome";
import type { AvatarSpec } from "@/features/variants/data/dataDisplay/avatarVariants";
import { DATA_SAMPLE } from "@/features/variants/data/dataDisplay/sampleContent";
import { fieldFill } from "@/components/preview/formControlTheme";

/**
 * One avatar variant, drawn in company wherever the variant allows it.
 *
 * A single avatar tells you almost nothing: the questions that matter are whether
 * four of them are still distinguishable, whether the initials survive the
 * smallest size, and whether a ring is needed to separate them. So most layouts
 * here show the team, not one person.
 */

const SAMPLE = DATA_SAMPLE.avatar;

export function AvatarSpecimen({ spec }: { spec: AvatarSpec }) {
  const theme = useDataTheme();
  const ns = dataSurface(theme, "surface");

  return (
    <DataStage theme={theme} minHeight="5.5rem" align="center">
      {spec.layout === "identity" ? (
        <Identity theme={theme} ns={ns} spec={spec} />
      ) : spec.layout === "stack" ? (
        <Stack theme={theme} ns={ns} spec={spec} />
      ) : spec.layout === "scale" ? (
        <Scale theme={theme} ns={ns} spec={spec} />
      ) : spec.layout === "single" ? (
        <AvatarBubble
          theme={theme}
          person={SAMPLE.people[0]}
          spec={spec}
          size={spec.size ?? 34}
          onSurface={ns.background}
        />
      ) : (
        <Row theme={theme} ns={ns} spec={spec} />
      )}
    </DataStage>
  );
}

/** The team side by side — the comparison that decides whether a fill works. */
function Row({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: AvatarSpec;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      {SAMPLE.people.slice(0, 4).map((person) => (
        <AvatarBubble
          key={person.name}
          theme={theme}
          person={person}
          spec={spec}
          size={spec.size ?? 28}
          onSurface={ns.background}
        />
      ))}
    </div>
  );
}

/** Overlapped, closed by an overflow count. */
function Stack({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: AvatarSpec;
}) {
  const size = spec.size ?? 28;

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {SAMPLE.people.slice(0, 3).map((person, index) => (
        <span
          key={person.name}
          style={{
            marginLeft: index === 0 ? 0 : -Math.round(size * 0.32),
            // Later avatars sit on top, so the stack reads left to right.
            zIndex: index,
            display: "inline-flex",
          }}
        >
          <AvatarBubble
            theme={theme}
            person={person}
            spec={spec}
            size={size}
            onSurface={ns.background}
          />
        </span>
      ))}
      <span
        style={{
          ...theme.type("small", 0.86),
          display: "grid",
          placeItems: "center",
          width: size,
          height: size,
          marginLeft: -Math.round(size * 0.32),
          zIndex: 3,
          fontWeight: 700,
          borderRadius: 999,
          color: ns.body,
          backgroundColor: fieldFill(theme.tokens, 0.8),
          boxShadow: `0 0 0 2px ${ns.background}`,
        }}
      >
        {SAMPLE.overflow}
      </span>
    </div>
  );
}

/** Avatar, name and role — the block that appears in owner cells and menus. */
function Identity({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: AvatarSpec;
}) {
  const person = SAMPLE.people[0];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        minWidth: 0,
        maxWidth: "100%",
      }}
    >
      <AvatarBubble
        theme={theme}
        person={person}
        spec={spec}
        size={spec.size ?? 26}
        onSurface={ns.background}
      />
      <span style={{ minWidth: 0 }}>
        <span
          style={{
            ...theme.type("small", 1),
            fontWeight: 600,
            color: ns.heading,
            display: "block",
            ...CLAMP,
          }}
        >
          {person.name}
        </span>
        <span
          style={{
            ...theme.type("small", 0.86),
            color: ns.muted,
            display: "block",
            ...CLAMP,
          }}
        >
          {person.role}
        </span>
      </span>
    </div>
  );
}

/** The size ramp, so the smallest cell size can be judged before it ships. */
function Scale({
  theme,
  ns,
  spec,
}: {
  theme: DataTheme;
  ns: DataSurface;
  spec: AvatarSpec;
}) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 7 }}>
      {SAMPLE.sizeScale.map((size) => (
        <AvatarBubble
          key={size}
          theme={theme}
          person={SAMPLE.people[0]}
          spec={spec}
          size={size}
          onSurface={ns.background}
        />
      ))}
    </div>
  );
}
