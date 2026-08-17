import type { CSSProperties } from "react";
import {
  FieldFrame,
  SpecimenStage,
} from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import type { TextareaSpec } from "@/features/variants/data/formControls/textareaVariants";
import { withAlpha } from "@/lib/color";

/**
 * One textarea variant. Patterns that need a strip fused to the box — a
 * toolbar, a counter footer, docked actions — take the padding off the frame and
 * lay out their own sections, which is why the box is assembled here rather
 * than handed straight to `FieldFrame`.
 */
export function TextareaSpecimen({ spec }: { spec: TextareaSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.textarea;
  const { y, x } = theme.density(spec.density);
  const hasSections = spec.pattern !== "plain" && spec.pattern !== "autogrow";
  const isError = spec.state === "error";

  const helper =
    spec.helper === "error"
      ? sample.error
      : spec.helper === "hint"
        ? sample.helper
        : null;

  return (
    <SpecimenStage theme={theme}>
      <FieldFrame
        theme={theme}
        chrome={spec}
        label={sample.label}
        helper={helper}
        helperTone={isError ? "error" : "muted"}
        // A pill radius would bow the sides of a tall box, so multi-line fields
        // cap what the global radius is allowed to do.
        boxStyle={{
          borderRadius: theme.radius(spec.radius, 14),
          ...(hasSections ? { padding: 0, overflow: "hidden" } : null),
        }}
      >
        {spec.pattern === "toolbar" ? (
          <Toolbar theme={theme} pad={`${Math.round(y * 0.7)}px ${x}px`} />
        ) : null}

        <Body
          theme={theme}
          text={sample.value}
          style={hasSections ? { padding: `${y}px ${x}px` } : undefined}
          lines={spec.pattern === "autogrow" ? 3 : 2}
        />

        {spec.pattern === "counter-footer" ? (
          <Footer theme={theme} pad={`${Math.round(y * 0.7)}px ${x}px`}>
            <span
              style={{
                ...theme.type("small"),
                marginLeft: "auto",
                color: isError
                  ? theme.tokens.roles.error.base
                  : theme.tokens.surface.muted,
              }}
            >
              {sample.counter}
            </span>
          </Footer>
        ) : null}

        {spec.pattern === "footer-actions" ? (
          <Footer theme={theme} pad={`${Math.round(y * 0.7)}px ${x}px`}>
            <span
              style={{ ...theme.type("small"), color: theme.tokens.surface.muted }}
            >
              {sample.counter}
            </span>
            <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <MiniButton theme={theme} tone="quiet">
                {FORM_SAMPLE.button.secondary}
              </MiniButton>
              <MiniButton theme={theme} tone="primary">
                {FORM_SAMPLE.button.label}
              </MiniButton>
            </span>
          </Footer>
        ) : null}

        {spec.resizable ? <ResizeGrip theme={theme} /> : null}
      </FieldFrame>
    </SpecimenStage>
  );
}

function Body({
  theme,
  text,
  style,
  lines,
}: {
  theme: FormControlTheme;
  text: string;
  style?: CSSProperties;
  lines: number;
}) {
  return (
    <p
      style={{
        ...theme.type("paragraph"),
        color: theme.tokens.surface.heading,
        // Height is set by line count rather than by a fixed pixel value, so the
        // box breathes with whichever type pairing is selected.
        minHeight: `${lines * 1.5}em`,
        margin: 0,
        ...style,
      }}
    >
      {text}
    </p>
  );
}

function Toolbar({ theme, pad }: { theme: FormControlTheme; pad: string }) {
  const { surface } = theme.tokens;

  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: pad,
        borderBottom: `1px solid ${surface.border}`,
        color: surface.muted,
        ...theme.type("label"),
      }}
    >
      <span style={{ fontWeight: 700 }}>B</span>
      <span style={{ fontStyle: "italic" }}>I</span>
      <span style={{ textDecoration: "underline" }}>U</span>
      <span style={{ opacity: 0.5 }}>|</span>
      <span>&#8226; List</span>
      <span>Link</span>
    </div>
  );
}

function Footer({
  theme,
  pad,
  children,
}: {
  theme: FormControlTheme;
  pad: string;
  children: React.ReactNode;
}) {
  const { surface } = theme.tokens;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: pad,
        borderTop: `1px solid ${surface.border}`,
        backgroundColor: withAlpha(surface.border, 0.25),
      }}
    >
      {children}
    </div>
  );
}

function MiniButton({
  theme,
  tone,
  children,
}: {
  theme: FormControlTheme;
  tone: "primary" | "quiet";
  children: React.ReactNode;
}) {
  const { roles, surface } = theme.tokens;

  return (
    <span
      style={{
        ...theme.type("small"),
        padding: "3px 9px",
        borderRadius: theme.radius(undefined, 999),
        backgroundColor: tone === "primary" ? roles.primary.base : "transparent",
        color: tone === "primary" ? roles.primary.on : surface.muted,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

/** The two-stroke grip that says a box can be dragged taller. */
function ResizeGrip({ theme }: { theme: FormControlTheme }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        right: 3,
        bottom: 3,
        width: 9,
        height: 9,
        borderRight: `2px solid ${theme.tokens.surface.muted}`,
        borderBottom: `2px solid ${theme.tokens.surface.muted}`,
        opacity: 0.5,
      }}
    />
  );
}
