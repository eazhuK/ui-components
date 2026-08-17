import type { CSSProperties, ReactNode } from "react";
import {
  FeedbackStage,
  statusPaint,
  useFeedbackTheme,
  type FeedbackTheme,
  type StatusPaint,
} from "@/components/preview/feedback/chrome";
import { fieldFill } from "@/components/preview/formControlTheme";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/ui/icons";
import type { AccordionSpec } from "@/features/variants/data/feedback/accordionVariants";
import { FEEDBACK_SAMPLE } from "@/features/variants/data/feedback/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One accordion variant, always with the same first item open.
 *
 * Ten accordions are only comparable if all ten are in the same state, so the
 * open row never moves: what changes between cards is the furniture around it —
 * whether each item is a card, a ruled row or a tinted slab, and what marks a
 * row as openable.
 */

const SAMPLE = FEEDBACK_SAMPLE.accordion;
/** Two rows is enough to show the pattern and keeps every card the same height. */
const ITEMS = SAMPLE.items.slice(0, 2);

export function AccordionSpecimen({ spec }: { spec: AccordionSpec }) {
  const theme = useFeedbackTheme();
  const paint = statusPaint(theme, spec.tone, "surface");
  const { surface } = theme.tokens;
  const separated = spec.layout === "separated";
  const radius = theme.radius(spec.radius, 12);

  const shell: CSSProperties =
    spec.layout === "bordered"
      ? {
          border: `${theme.borderWidth}px solid ${surface.border}`,
          borderRadius: radius,
          backgroundColor: surface.surface,
          overflow: "hidden",
        }
      : {};

  return (
    <FeedbackStage theme={theme} minHeight="6.5rem">
      <div
        style={{
          ...shell,
          display: "flex",
          flexDirection: "column",
          gap: separated ? 6 : spec.layout === "filled" ? 4 : 0,
          width: "100%",
          minWidth: 0,
        }}
      >
        {ITEMS.map((item, index) => (
          <Item
            key={item.question}
            theme={theme}
            paint={paint}
            spec={spec}
            index={index}
            open={index === SAMPLE.openIndex}
            question={item.question}
            answer={item.answer}
            hint={item.hint}
            last={index === ITEMS.length - 1}
          />
        ))}
      </div>
    </FeedbackStage>
  );
}

function Item({
  theme,
  paint,
  spec,
  index,
  open,
  question,
  answer,
  hint,
  last,
}: {
  theme: FeedbackTheme;
  paint: StatusPaint;
  spec: AccordionSpec;
  index: number;
  open: boolean;
  question: string;
  answer: string;
  hint: string;
  last: boolean;
}) {
  const { surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const separated = spec.layout === "separated";
  const filled = spec.layout === "filled";
  const radius = theme.radius(spec.radius, 12);
  const tinted = filled && spec.activeTint && open;

  const wrapper: CSSProperties = {
    minWidth: 0,
    overflow: "hidden",
    ...(separated
      ? {
          border: `${theme.borderWidth}px solid ${surface.border}`,
          borderRadius: radius,
          backgroundColor: surface.surface,
          boxShadow: spec.shadow ? theme.shadow(spec.shadow) : undefined,
        }
      : null),
    ...(filled
      ? { borderRadius: radius, backgroundColor: fieldFill(theme.tokens, 0.45) }
      : null),
    // The last row never carries a rule: a divider under the final item is a
    // border pretending to be a separator.
    ...(spec.dividers && !separated && !filled && !last
      ? { borderBottom: `${theme.borderWidth}px solid ${surface.border}` }
      : null),
    ...(spec.edge === "left" && open
      ? { borderLeft: `3px solid ${paint.accent}` }
      : null),
  };

  const marker = (
    <Indicator theme={theme} spec={spec} paint={paint} open={open} />
  );

  return (
    <div style={wrapper}>
      <div
        aria-expanded={open}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: `${y + 1}px ${x}px`,
          minWidth: 0,
          backgroundColor: tinted ? paint.badge : undefined,
        }}
      >
        {spec.indicatorLeading ? marker : null}
        {spec.numbered ? (
          <span
            aria-hidden="true"
            style={{
              ...theme.type("small", 0.8),
              display: "grid",
              placeItems: "center",
              width: 17,
              height: 17,
              flexShrink: 0,
              fontWeight: 700,
              borderRadius: 999,
              backgroundColor: paint.badge,
              color: paint.onBadge,
            }}
          >
            {index + 1}
          </span>
        ) : null}

        <span
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            flex: 1,
            minWidth: 0,
          }}
        >
          {spec.hint ? (
            <span
              style={{
                ...theme.type("small", 0.76),
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: tinted ? withAlpha(paint.onBadge, 0.75) : surface.muted,
              }}
            >
              {hint}
            </span>
          ) : null}
          <span
            style={{
              ...theme.type("label", 0.9),
              fontWeight: open ? 650 : 550,
              color: tinted ? paint.onBadge : surface.heading,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {question}
          </span>
        </span>

        {spec.indicatorLeading ? null : marker}
      </div>

      {open ? (
        <div
          style={{
            padding: `0 ${x}px ${y + 3}px`,
            paddingLeft: spec.indicatorLeading ? x + 20 : x,
          }}
        >
          <span style={{ ...theme.type("small", 0.88), color: surface.body }}>
            {answer}
          </span>
        </div>
      ) : null}
    </div>
  );
}

/** The marker that says a row opens, in whichever dialect the variant speaks. */
function Indicator({
  theme,
  spec,
  paint,
  open,
}: {
  theme: FeedbackTheme;
  spec: AccordionSpec;
  paint: StatusPaint;
  open: boolean;
}): ReactNode {
  if (spec.indicator === "none") return null;

  const style = {
    width: spec.indicator === "caret" ? 12 : 14,
    height: spec.indicator === "caret" ? 12 : 14,
    flexShrink: 0,
    color: open ? paint.accent : theme.tokens.surface.muted,
  };

  if (spec.indicator === "plus-minus") {
    return open ? <MinusIcon style={style} /> : <PlusIcon style={style} />;
  }

  if (spec.indicator === "caret") {
    return open ? (
      <ChevronDownIcon style={style} />
    ) : (
      <ChevronRightIcon style={style} />
    );
  }

  return open ? (
    <ChevronUpIcon style={style} />
  ) : (
    <ChevronDownIcon style={style} />
  );
}
