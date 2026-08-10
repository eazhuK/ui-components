import type { ComponentVariantConfig } from "@/features/variants/variantTypes";
import { cn } from "@/lib/cn";

/**
 * Dummy catalogue — two components at the real scale of ten variants each,
 * enough to prove the selection engine end to end. The other components are not
 * built yet; each one is added here as data, with no change to the engine, the
 * page or the state.
 */

/** Shared preview shells so a variant is described by its classes alone. */
function ButtonPreview({
  className,
  label = "Continue",
}: {
  className: string;
  label?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap",
        className,
      )}
    >
      {label}
    </span>
  );
}

function CardPreview({
  className,
  children,
}: {
  className: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("w-full max-w-[13rem] text-left", className)}>
      {children ?? (
        <>
          <div className="h-2 w-1/2 rounded-full bg-slate-300" />
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-slate-200" />
            <div className="h-1.5 w-3/4 rounded-full bg-slate-200" />
          </div>
        </>
      )}
    </div>
  );
}

const BUTTON_CONFIG: ComponentVariantConfig = {
  id: "button",
  title: "Button Style",
  description:
    "How the primary action presents itself: fill, shape, weight and how loudly it asks to be pressed.",
  group: "Actions",
  guidance:
    "Mark every style you would accept, then promote the single one you would ship. Reject the ones that are off-brand.",
  commentPlaceholder:
    "e.g. keep corners soft, and avoid gradients on primary actions.",
  variants: [
    {
      id: "solid-rounded",
      title: "Solid Rounded",
      description: "Filled brand button with a soft 8px corner. The safe default.",
      preview: (
        <ButtonPreview className="bg-brand-600 rounded-lg px-4 py-2 text-white" />
      ),
      tags: ["default", "high emphasis"],
    },
    {
      id: "solid-pill",
      title: "Solid Pill",
      description: "Fully rounded fill. Friendly, consumer-facing tone.",
      preview: (
        <ButtonPreview className="bg-brand-600 rounded-full px-5 py-2 text-white" />
      ),
      tags: ["friendly"],
    },
    {
      id: "solid-square",
      title: "Solid Square",
      description: "Sharp corners for a technical, editorial feel.",
      preview: (
        <ButtonPreview className="bg-brand-600 rounded-none px-4 py-2 text-white" />
      ),
      tags: ["technical"],
    },
    {
      id: "outline",
      title: "Outline",
      description: "Bordered with no fill. Pairs with a solid primary nearby.",
      preview: (
        <ButtonPreview className="border-brand-600 text-brand-700 rounded-lg border px-4 py-2" />
      ),
      tags: ["medium emphasis"],
    },
    {
      id: "ghost",
      title: "Ghost",
      description: "Text only until hovered. For low-priority actions.",
      preview: (
        <ButtonPreview className="rounded-lg px-4 py-2 text-slate-600" />
      ),
      tags: ["low emphasis"],
    },
    {
      id: "soft-tinted",
      title: "Soft Tinted",
      description: "Light brand wash with brand text. Quiet but still coloured.",
      preview: (
        <ButtonPreview className="bg-brand-50 text-brand-700 rounded-lg px-4 py-2" />
      ),
      tags: ["subtle"],
    },
    {
      id: "gradient",
      title: "Gradient",
      description: "Two-tone brand gradient. Marketing-led, more expressive.",
      preview: (
        <ButtonPreview className="from-brand-500 to-brand-700 rounded-lg bg-gradient-to-r px-4 py-2 text-white" />
      ),
      tags: ["expressive"],
    },
    {
      id: "elevated",
      title: "Elevated",
      description: "Solid fill lifted by a shadow. Reads as physically pressable.",
      preview: (
        <ButtonPreview className="bg-brand-600 shadow-brand-600/30 rounded-lg px-4 py-2 text-white shadow-lg" />
      ),
      tags: ["tactile"],
    },
    {
      id: "with-icon",
      title: "Icon + Label",
      description: "Leading glyph before the label to signal the action type.",
      preview: (
        <ButtonPreview
          className="bg-brand-600 rounded-lg px-4 py-2 text-white"
          label="→ Continue"
        />
      ),
      tags: ["scannable"],
    },
    {
      id: "underline-link",
      title: "Underlined Link",
      description: "Inline link styling. Minimal, best inside dense text.",
      preview: (
        <ButtonPreview className="text-brand-700 px-1 py-2 underline underline-offset-4" />
      ),
      tags: ["minimal"],
    },
  ],
};

const CARD_CONFIG: ComponentVariantConfig = {
  id: "card",
  title: "Card Style",
  description:
    "How grouped content is framed: border, elevation, corner radius and internal breathing room.",
  group: "Data display",
  guidance:
    "Cards repeat everywhere, so favour the styles that stay calm when twenty of them sit on one screen.",
  commentPlaceholder: "e.g. borders over shadows, and never both at once.",
  variants: [
    {
      id: "flat-bordered",
      title: "Flat Bordered",
      description: "Hairline border, no shadow. Calm in long lists.",
      preview: (
        <CardPreview className="border-line rounded-xl border bg-white p-3" />
      ),
      tags: ["default", "calm"],
    },
    {
      id: "elevated",
      title: "Elevated",
      description: "Borderless with a soft drop shadow to float off the canvas.",
      preview: (
        <CardPreview className="rounded-xl bg-white p-3 shadow-lg" />
      ),
      tags: ["floating"],
    },
    {
      id: "soft-rounded",
      title: "Soft Rounded",
      description: "Generous 16px radius and a light tint. Approachable.",
      preview: (
        <CardPreview className="bg-brand-50/70 rounded-2xl p-3" />
      ),
      tags: ["friendly"],
    },
    {
      id: "media-top",
      title: "Media Top",
      description: "Full-bleed image band above the content block.",
      preview: (
        <CardPreview className="border-line overflow-hidden rounded-xl border bg-white">
          <div className="from-brand-400 to-brand-600 h-10 bg-gradient-to-br" />
          <div className="p-3">
            <div className="h-2 w-1/2 rounded-full bg-slate-300" />
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-slate-200" />
          </div>
        </CardPreview>
      ),
      tags: ["visual"],
    },
    {
      id: "horizontal",
      title: "Horizontal",
      description: "Thumbnail beside the text. Efficient in vertical lists.",
      preview: (
        <CardPreview className="border-line flex items-center gap-3 rounded-xl border bg-white p-3">
          <div className="bg-brand-100 size-9 shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1">
            <div className="h-2 w-2/3 rounded-full bg-slate-300" />
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200" />
          </div>
        </CardPreview>
      ),
      tags: ["compact"],
    },
    {
      id: "accent-bar",
      title: "Accent Bar",
      description: "Coloured left edge to carry status or category.",
      preview: (
        <CardPreview className="border-line border-l-brand-600 rounded-xl border border-l-4 bg-white p-3" />
      ),
      tags: ["status"],
    },
    {
      id: "tinted-header",
      title: "Tinted Header",
      description: "Shaded title strip separating heading from body.",
      preview: (
        <CardPreview className="border-line overflow-hidden rounded-xl border bg-white">
          <div className="border-line bg-canvas border-b px-3 py-2">
            <div className="h-2 w-1/2 rounded-full bg-slate-300" />
          </div>
          <div className="space-y-1.5 p-3">
            <div className="h-1.5 w-full rounded-full bg-slate-200" />
            <div className="h-1.5 w-2/3 rounded-full bg-slate-200" />
          </div>
        </CardPreview>
      ),
      tags: ["structured"],
    },
    {
      id: "borderless",
      title: "Borderless",
      description: "No frame at all — grouping comes from spacing alone.",
      preview: <CardPreview className="bg-transparent p-3" />,
      tags: ["minimal"],
    },
    {
      id: "dense",
      title: "Dense",
      description: "Tight padding and smaller type to fit more on screen.",
      preview: (
        <CardPreview className="border-line rounded-lg border bg-white p-2">
          <div className="h-1.5 w-1/2 rounded-full bg-slate-300" />
          <div className="mt-1 space-y-1">
            <div className="h-1 w-full rounded-full bg-slate-200" />
            <div className="h-1 w-3/4 rounded-full bg-slate-200" />
          </div>
        </CardPreview>
      ),
      tags: ["data heavy"],
    },
    {
      id: "outlined-dashed",
      title: "Dashed Outline",
      description: "Dashed frame reading as a placeholder or drop target.",
      preview: (
        <CardPreview className="border-line rounded-xl border border-dashed bg-transparent p-3" />
      ),
      tags: ["placeholder"],
    },
  ],
};

/** Registry, in navigation order. */
export const DUMMY_COMPONENT_CONFIGS: ComponentVariantConfig[] = [
  BUTTON_CONFIG,
  CARD_CONFIG,
];

export const FIRST_COMPONENT_ID = DUMMY_COMPONENT_CONFIGS[0].id;

export function getComponentConfig(
  componentId: string | undefined,
): ComponentVariantConfig | null {
  if (!componentId) return null;

  return (
    DUMMY_COMPONENT_CONFIGS.find((config) => config.id === componentId) ?? null
  );
}
