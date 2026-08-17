import { Link, useMatches } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { MenuIcon, PlusIcon } from "@/components/ui/icons";
import { useConfig } from "@/features/configurator/ConfigContext";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";

interface RouteHandle {
  label?: string;
}

interface TopbarProps {
  onOpenNav: () => void;
  onToggleDesktopNav?: () => void;
}

export function Topbar({ onOpenNav, onToggleDesktopNav }: TopbarProps) {
  const matches = useMatches();
  const { config } = useConfig();
  const { draft, completedStepCount, totalStepCount, saveDraft } =
    useConfigurator();

  // Breadcrumb trail comes from `handle.label` on each matched route.
  const trail = matches
    .map((match) => (match.handle as RouteHandle | undefined)?.label)
    .filter((label): label is string => Boolean(label));

  return (
    <header className="border-line bg-surface/80 sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b px-4 backdrop-blur sm:px-6 print:hidden">
      {/* Mobile nav toggle */}
      <button
        type="button"
        onClick={onOpenNav}
        aria-label="Open navigation"
        className="-ml-1 rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
      >
        <MenuIcon className="size-5" />
      </button>

      {/* Desktop nav toggle */}
      {onToggleDesktopNav ? (
        <button
          type="button"
          onClick={onToggleDesktopNav}
          aria-label="Toggle desktop navigation"
          className="-ml-2 hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:block"
        >
          <MenuIcon className="size-5" />
        </button>
      ) : null}

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex items-center gap-2 text-sm">
          {trail.map((label, index) => (
            <li key={label} className="flex min-w-0 items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
              ) : null}
              <span
                className={
                  index === trail.length - 1
                    ? "truncate font-medium text-slate-900"
                    : "hidden truncate text-slate-500 sm:inline"
                }
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      {draft ? (
        <>
          <Badge tone={draft.status === "completed" ? "success" : "brand"}>
            {draft.status === "completed"
              ? "Completed"
              : `Draft · ${completedStepCount}/${totalStepCount}`}
          </Badge>
          <Button
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => saveDraft(config)}
          >
            Save
          </Button>
        </>
      ) : null}

      <Link
        to={ROUTES.newConfiguration}
        className={buttonClasses("secondary", "sm", "hidden sm:inline-flex")}
      >
        <PlusIcon className="size-4" />
        New
      </Link>

      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-600"
      >
        DK
      </span>
    </header>
  );
}
