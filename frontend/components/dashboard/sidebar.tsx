"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeftClose, PanelLeft, Sparkles } from "lucide-react";
import { Logo, LogoMark } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { navItems } from "./nav-items";
import { useUiStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";

function NavLinks({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1 px-3">
      {navItems.map((item) => {
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={cn(
              "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/60",
              collapsed && "justify-center px-0",
            )}
          >
            {active && (
              <motion.span
                layoutId="sidebar-active"
                className="absolute inset-0 -z-10 rounded-lg border border-primary/30 bg-primary/10"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <item.icon
              className={cn(
                "h-[18px] w-[18px] shrink-0",
                active && "text-primary",
              )}
            />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

function UpgradeCard() {
  return (
    <div className="mx-3 mb-3 overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="absolute" />
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Sparkles className="h-4 w-4 text-primary" /> Go Pro
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Unlock 500 proposals/month & advanced controls.
      </p>
      <Button asChild variant="gradient" size="sm" className="mt-3 w-full">
        <Link href="/dashboard/settings">Upgrade</Link>
      </Button>
    </div>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUiStore();

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-card/30 transition-[width] duration-300 ease-in-out lg:flex",
        sidebarCollapsed ? "w-[76px]" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center border-b border-border px-4",
          sidebarCollapsed ? "justify-center" : "justify-between",
        )}
      >
        {sidebarCollapsed ? <LogoMark /> : <Logo href="/dashboard" />}
        {!sidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {sidebarCollapsed && (
        <button
          onClick={toggleSidebar}
          className="mx-auto mt-3 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Expand sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </button>
      )}

      <div className="flex flex-1 flex-col justify-between py-4">
        <NavLinks collapsed={sidebarCollapsed} />
        {!sidebarCollapsed && <UpgradeCard />}
      </div>
    </aside>
  );
}

export function MobileSidebar() {
  const { mobileNavOpen, setMobileNav } = useUiStore();
  return (
    <AnimatePresence>
      {mobileNavOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileNav(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border glass-strong lg:hidden"
          >
            <div className="flex h-16 items-center border-b border-border px-4">
              <Logo href="/dashboard" />
            </div>
            <div className="flex flex-1 flex-col justify-between py-4">
              <NavLinks
                collapsed={false}
                onNavigate={() => setMobileNav(false)}
              />
              <UpgradeCard />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
