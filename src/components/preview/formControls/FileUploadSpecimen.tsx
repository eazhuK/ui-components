import type { ReactNode } from "react";
import {
  FieldFrame,
  SpecimenStage,
  fieldBoxStyle,
} from "@/components/preview/formControls/chrome";
import {
  useFormControlTheme,
  type FormControlTheme,
} from "@/components/preview/formControlTheme";
import {
  CloseIcon,
  ImageIcon,
  PaperclipIcon,
  UploadIcon,
} from "@/components/ui/icons";
import type { FileUploadSpec } from "@/features/variants/data/formControls/fileUploadVariants";
import { FORM_SAMPLE } from "@/features/variants/data/formControls/sampleContent";
import { withAlpha } from "@/lib/color";

/**
 * One file upload variant. Every pattern lays out its own body, so the shared
 * frame here contributes only the label and the accepted-formats line — the
 * parts an upload has in common with every other field.
 */
export function FileUploadSpecimen({ spec }: { spec: FileUploadSpec }) {
  const theme = useFormControlTheme();
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <SpecimenStage theme={theme}>
      <FieldFrame
        theme={theme}
        chrome={spec}
        label={sample.label}
        helper={spec.helper ? sample.helper : null}
        boxStyle={
          // Only the drop targets keep the frame's own box; the rest compose
          // their bodies out of separate pieces.
          spec.pattern === "dropzone"
            ? { padding: 0 }
            : {
                padding: 0,
                border: "none",
                backgroundColor: "transparent",
                boxShadow: "none",
              }
        }
      >
        <Body theme={theme} spec={spec} />
      </FieldFrame>
    </SpecimenStage>
  );
}

function Body({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  switch (spec.pattern) {
    case "dropzone":
      return <Dropzone theme={theme} spec={spec} />;
    case "avatar":
      return <Avatar theme={theme} spec={spec} />;
    case "field":
      return <FieldWithBrowse theme={theme} spec={spec} />;
    case "button-row":
      return <ButtonRow theme={theme} spec={spec} />;
    case "attached-file":
      return <AttachedFile theme={theme} spec={spec} />;
    case "progress":
      return <Progress theme={theme} spec={spec} />;
    case "thumbnail":
      return <Thumbnail theme={theme} spec={spec} />;
    case "list":
      return <FileList theme={theme} spec={spec} />;
  }
}

function Dropzone({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.fileUpload;
  const active = spec.state === "focused";

  return (
    <span
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        padding: "14px 10px",
        textAlign: "center",
      }}
    >
      <UploadIcon
        style={{
          width: 20,
          height: 20,
          color: active ? roles.primary.base : surface.muted,
        }}
      />
      <span style={{ ...theme.type("paragraph"), color: surface.body }}>
        {sample.prompt}
      </span>
    </span>
  );
}

function Avatar({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        style={{
          ...fieldBoxStyle(theme, spec),
          width: 46,
          height: 46,
          flexShrink: 0,
          borderRadius: 999,
          display: "grid",
          placeItems: "center",
          color: roles.primary.base,
        }}
      >
        <ImageIcon style={{ width: 18, height: 18 }} />
      </span>

      <span style={{ minWidth: 0 }}>
        <span
          style={{
            ...theme.type("paragraph"),
            display: "block",
            color: surface.heading,
          }}
        >
          {sample.file}
        </span>
        <span
          style={{ ...theme.type("small"), display: "block", color: surface.muted }}
        >
          {sample.action} · {sample.size}
        </span>
      </span>
    </span>
  );
}

function FieldWithBrowse({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <span
      style={{
        ...fieldBoxStyle(theme, spec),
        display: "flex",
        alignItems: "stretch",
        overflow: "hidden",
      }}
    >
      <span
        style={{
          ...theme.type("paragraph"),
          flex: 1,
          minWidth: 0,
          padding: `${y}px ${x}px`,
          color: surface.heading,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {sample.file}
      </span>
      <span
        style={{
          ...theme.type("small"),
          display: "flex",
          alignItems: "center",
          padding: `${y}px ${x}px`,
          backgroundColor: withAlpha(surface.border, 0.4),
          borderLeft: `1px solid ${surface.border}`,
          color: surface.body,
          whiteSpace: "nowrap",
        }}
      >
        {sample.action}
      </span>
    </span>
  );
}

function ButtonRow({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <span style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <span
        style={{
          ...theme.type("button", 0.95),
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: `${y}px ${Math.round(x * 1.3)}px`,
          borderRadius: theme.radius(spec.radius, 999),
          border: `${theme.borderWidth}px solid ${roles.primary.base}`,
          color: roles.primary.base,
          whiteSpace: "nowrap",
        }}
      >
        <UploadIcon style={{ width: 14, height: 14 }} />
        {sample.action}
      </span>
      <span
        style={{
          ...theme.type("small"),
          color: surface.muted,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {sample.file}
      </span>
    </span>
  );
}

/** A bordered row naming one file, with its size and a remove control. */
function FileRow({
  theme,
  spec,
  name,
  meta,
  icon,
  divided = false,
  bordered = true,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
  name: string;
  meta: ReactNode;
  icon: ReactNode;
  divided?: boolean;
  bordered?: boolean;
}) {
  const { surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);

  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        padding: `${y}px ${x}px`,
        ...(bordered ? fieldBoxStyle(theme, spec) : null),
        ...(divided ? { borderTop: `1px solid ${surface.border}` } : null),
      }}
    >
      {icon}
      <span style={{ minWidth: 0, flex: 1 }}>
        <span
          style={{
            ...theme.type("paragraph"),
            display: "block",
            color: surface.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </span>
        <span
          style={{ ...theme.type("small"), display: "block", color: surface.muted }}
        >
          {meta}
        </span>
      </span>
      <CloseIcon
        style={{ width: 13, height: 13, flexShrink: 0, color: surface.muted }}
      />
    </span>
  );
}

function AttachedFile({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles } = theme.tokens;
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <FileRow
      theme={theme}
      spec={spec}
      name={sample.file}
      meta={sample.size}
      icon={
        <PaperclipIcon
          style={{ width: 15, height: 15, flexShrink: 0, color: roles.primary.base }}
        />
      }
    />
  );
}

function Progress({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <span
      style={{
        ...fieldBoxStyle(theme, spec),
        display: "block",
        padding: `${y}px ${x}px`,
      }}
    >
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            ...theme.type("paragraph"),
            flex: 1,
            minWidth: 0,
            color: surface.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {sample.file}
        </span>
        <span style={{ ...theme.type("small"), color: surface.muted }}>
          {sample.progress}%
        </span>
        <CloseIcon style={{ width: 13, height: 13, color: surface.muted }} />
      </span>

      <span
        style={{
          display: "block",
          marginTop: 6,
          height: 4,
          borderRadius: 999,
          backgroundColor: withAlpha(surface.border, 0.9),
          overflow: "hidden",
        }}
      >
        <span
          style={{
            display: "block",
            width: `${sample.progress}%`,
            height: "100%",
            borderRadius: 999,
            backgroundColor: roles.primary.base,
          }}
        />
      </span>
    </span>
  );
}

function Thumbnail({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles, surface } = theme.tokens;
  const { y, x } = theme.density(spec.density);
  const sample = FORM_SAMPLE.fileUpload;

  return (
    <span
      style={{
        ...fieldBoxStyle(theme, spec),
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: `${y}px ${x}px`,
      }}
    >
      <span
        style={{
          width: 40,
          height: 40,
          flexShrink: 0,
          borderRadius: theme.radius(spec.radius, 8),
          display: "grid",
          placeItems: "center",
          backgroundColor: roles.primary.soft,
          color: roles.primary.onSoft,
        }}
      >
        <ImageIcon style={{ width: 18, height: 18 }} />
      </span>

      <span style={{ minWidth: 0, flex: 1 }}>
        <span
          style={{
            ...theme.type("paragraph"),
            display: "block",
            color: surface.heading,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {sample.file}
        </span>
        <span
          style={{ ...theme.type("small"), display: "block", color: surface.muted }}
        >
          {sample.size} · Replace
        </span>
      </span>

      <CloseIcon
        style={{ width: 13, height: 13, flexShrink: 0, color: surface.muted }}
      />
    </span>
  );
}

function FileList({
  theme,
  spec,
}: {
  theme: FormControlTheme;
  spec: FileUploadSpec;
}) {
  const { roles, surface } = theme.tokens;
  const sample = FORM_SAMPLE.fileUpload;

  const icon = (
    <PaperclipIcon
      style={{ width: 14, height: 14, flexShrink: 0, color: roles.primary.base }}
    />
  );

  return (
    <span
      style={{
        display: "block",
        borderRadius: theme.radius(spec.radius, 12),
        border: `${theme.borderWidth}px solid ${surface.border}`,
        overflow: "hidden",
      }}
    >
      <FileRow
        theme={theme}
        spec={spec}
        name={sample.file}
        meta={`${sample.size} · Uploaded`}
        icon={icon}
        bordered={false}
      />
      <FileRow
        theme={theme}
        spec={spec}
        name={sample.second}
        meta={`${sample.size} · ${sample.progress}%`}
        icon={icon}
        bordered={false}
        divided
      />
    </span>
  );
}
