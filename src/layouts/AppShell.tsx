import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

/**
 * The persistent product chrome: global navigation rail, top bar and a single
 * scroll container that every route renders into.
 *
 * Layout contract for child routes: the scroll region is height-constrained, so
 * a route may use `min-h-full` plus `sticky` edges (the wizard relies on this
 * for its progress bar and bottom navigation).
 */
export function AppShell() {
  const { pathname } = useLocation();
  const [isNavOpen, setNavOpen] = useState(false);
  const [isDesktopNavOpen, setDesktopNavOpen] = useState(true);

  // The wizard needs the horizontal space, so the rail collapses to icons.
  const isCompactNav = pathname.startsWith(ROUTES.wizard);

  // Close the mobile drawer whenever navigation happens.
  useEffect(() => setNavOpen(false), [pathname]);

  // `app-shell` / `app-shell-scroll` below are the two hooks the print
  // stylesheet needs to unwind this fixed-height, single-scroll-container layout
  // into one flowing document.
  return (
    <div className="bg-canvas app-shell flex h-dvh overflow-hidden">
      {isDesktopNavOpen ? (
        <Sidebar
          collapsed={isCompactNav}
          className="hidden lg:flex print:hidden"
        />
      ) : null}

      {isNavOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setNavOpen(false)}
            className="absolute inset-0 bg-slate-900/40"
          />
          <div className="absolute inset-y-0 left-0 w-52 shadow-xl">
            <Sidebar onClose={() => setNavOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar 
          onOpenNav={() => setNavOpen(true)} 
          onToggleDesktopNav={() => setDesktopNavOpen((prev) => !prev)}
        />

        <div className="app-shell-scroll flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
