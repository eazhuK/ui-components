import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/app/routes";
import { NAV_SECTIONS, type NavItemConfig } from "@/components/layout/navigation";
import { useConfigurator } from "@/features/configurator/ConfiguratorContext";
import { CloseIcon, SparkIcon } from "@/components/ui/icons";

interface SidebarProps {
  /** Icon-only rail. Used automatically inside the wizard to free up width. */
  collapsed?: boolean;
  /** Rendered inside the mobile drawer, which needs a close affordance. */
  onClose?: () => void;
  className?: string;
}

export function Sidebar({ collapsed = false, onClose, className }: SidebarProps) {
  const { draft } = useConfigurator();

  return (
    <aside
      className={cn(
        "border-line bg-surface flex h-full shrink-0 flex-col border-r transition-[width] duration-200",
        collapsed ? "w-16" : "w-52",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-line",
          collapsed ? "justify-center px-2" : "justify-between px-4",
        )}
      >
        <NavLink
          to={ROUTES.dashboard}
          className="flex items-center gap-2.5 overflow-hidden"
          title="Design Preference Configurator"
        >
          <span className="bg-brand-600 grid size-8 shrink-0 place-items-center rounded-lg text-white">
            <SparkIcon className="size-4" />
          </span>
          {collapsed ? null : (
            <span className="truncate text-sm leading-tight font-semibold text-slate-900">
              Design
              <span className="block text-xs font-normal text-slate-500">
                Preference Configurator
              </span>
            </span>
          )}
        </NavLink>

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <CloseIcon className="size-5" />
          </button>
        ) : null}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {NAV_SECTIONS.map((section, sectionIndex) => (
          <div key={section.title} className="mb-5 last:mb-0">
            {collapsed ? (
              sectionIndex > 0 && <div className="bg-line mx-3 mb-2 h-px" />
            ) : (
              <p className="px-3 pb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.to}>
                  <SidebarLink
                    item={item}
                    collapsed={collapsed}
                    disabled={Boolean(item.requiresDraft) && draft === null}
                    onNavigate={onClose}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {collapsed ? null : (
        <div className="border-line border-t p-4">
          <p className="text-xs text-slate-500">
            Selections are held in memory only — refreshing the page clears them.
          </p>
        </div>
      )}
    </aside>
  );
}

interface SidebarLinkProps {
  item: NavItemConfig;
  collapsed: boolean;
  disabled: boolean;
  onNavigate?: () => void;
}

function SidebarLink({
  item,
  collapsed,
  disabled,
  onNavigate,
}: SidebarLinkProps) {
  const { icon: ItemIcon, label } = item;

  const shared = cn(
    "flex items-center rounded-lg text-sm font-medium",
    collapsed ? "h-10 w-10 justify-center" : "gap-3 px-3 py-2",
  );

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        title={`${label} — start a configuration first`}
        className={cn(shared, "cursor-not-allowed text-slate-300")}
      >
        <ItemIcon className="size-5 shrink-0" />
        {collapsed ? null : <span className="truncate">{label}</span>}
      </span>
    );
  }

  return (
    <NavLink
      to={item.to}
      end={!item.matchNested}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          shared,
          isActive
            ? "bg-brand-50 text-brand-700"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
        )
      }
    >
      <ItemIcon className="size-5 shrink-0" />
      {collapsed ? null : <span className="truncate">{label}</span>}
    </NavLink>
  );
}
