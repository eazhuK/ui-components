import { paletteTokens } from "@/components/preview/paletteTokens";
import {
  COLOR_ROLE_IDS,
  COLOR_ROLE_LABELS,
  type ColorPalette,
  type ColorRoleId,
} from "@/features/variants/data/colorPalettes";
import { cn } from "@/lib/cn";

/**
 * One palette rendered as the card preview: the eight role swatches above a
 * miniature interface built entirely from that palette's own chrome. Showing
 * the roles in use is the point — a swatch strip alone does not tell anyone
 * whether the warning colour is readable on a button.
 */
interface PaletteSpecimenProps {
  palette: ColorPalette;
  className?: string;
}

/** Two-letter tags so a swatch stays labelled at grid size. */
const ROLE_ABBREVIATIONS: Record<ColorRoleId, string> = {
  primary: "Pri",
  secondary: "Sec",
  accent: "Acc",
  neutral: "Neu",
  success: "Suc",
  warning: "War",
  error: "Err",
  information: "Inf",
};

const STATUS_ROLES = ["success", "warning", "error", "information"] as const;

export function PaletteSpecimen({ palette, className }: PaletteSpecimenProps) {
  const { roles, surface } = paletteTokens(palette);

  return (
    <div
      className={cn("w-full overflow-hidden rounded-lg border", className)}
      style={{ backgroundColor: surface.canvas, borderColor: surface.border }}
    >
      <div className="grid grid-cols-4">
        {COLOR_ROLE_IDS.map((role) => (
          <div
            key={role}
            title={COLOR_ROLE_LABELS[role]}
            className="flex h-8 items-end justify-center pb-0.5"
            style={{ backgroundColor: roles[role].base }}
          >
            <span
              className="text-[9px] leading-none font-semibold"
              style={{ color: roles[role].on }}
            >
              {ROLE_ABBREVIATIONS[role]}
            </span>
          </div>
        ))}
      </div>

      <div className="p-2.5">
        <div
          className="rounded-md border p-2.5"
          style={{
            backgroundColor: surface.surface,
            borderColor: surface.border,
          }}
        >
          <p
            className="text-[11px] leading-tight font-semibold"
            style={{ color: surface.heading }}
          >
            Monthly recurring revenue
          </p>
          <p className="mt-0.5 text-[10px]" style={{ color: surface.muted }}>
            €48,210 · up 6.4% this quarter
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-1">
            <span
              className="rounded px-2 py-1 text-[10px] leading-none font-medium"
              style={{
                backgroundColor: roles.primary.base,
                color: roles.primary.on,
              }}
            >
              Primary
            </span>
            <span
              className="rounded border px-2 py-1 text-[10px] leading-none font-medium"
              style={{
                borderColor: roles.secondary.base,
                color: roles.secondary.base,
              }}
            >
              Secondary
            </span>
            <span
              className="rounded px-2 py-1 text-[10px] leading-none font-medium"
              style={{
                backgroundColor: roles.accent.soft,
                color: roles.accent.onSoft,
              }}
            >
              Accent
            </span>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {STATUS_ROLES.map((role) => (
              <span
                key={role}
                className="rounded-full px-1.5 py-0.5 text-[9px] leading-none font-medium"
                style={{
                  backgroundColor: roles[role].soft,
                  color: roles[role].onSoft,
                }}
              >
                {COLOR_ROLE_LABELS[role]}
              </span>
            ))}
          </div>

          <div className="mt-2 flex items-end gap-1" aria-hidden="true">
            {[40, 62, 28, 74, 52, 88, 46].map((height, index) => (
              <span
                key={height}
                className="w-full rounded-sm"
                style={{
                  height: `${height * 0.28}px`,
                  backgroundColor:
                    index === 5 ? roles.accent.base : roles.primary.base,
                  opacity: index === 5 ? 1 : 0.75,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
