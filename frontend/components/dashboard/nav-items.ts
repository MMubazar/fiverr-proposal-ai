import {
  LayoutDashboard,
  Sparkles,
  History,
  LayoutTemplate,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Generate Proposal", href: "/dashboard/generate", icon: Sparkles },
  { label: "Proposal History", href: "/dashboard/history", icon: History },
  { label: "Templates", href: "/dashboard/templates", icon: LayoutTemplate },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];
