/**
 * Role-based navigation: each role gets its own menu.
 * The dashboard shell reads this list, so a new page is one new entry here plus its route file.
 */
import type { LinkProps } from "@tanstack/react-router";
import {
  BadgeCheck,
  ChartColumn,
  Construction,
  Flag,
  Globe,
  History,
  Inbox,
  LayoutDashboard,
  ListChecks,
  Map,
  TriangleAlert,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Role = "citizen" | "authority" | "admin";

export interface NavItem {
  label: string;
  to: NonNullable<LinkProps["to"]>;
  icon: LucideIcon;
  /** true for a section's home page, so it is not highlighted on every sub-page. */
  exact: boolean;
}

export interface RoleNav {
  label: string;
  tagline: string;
  home: NonNullable<LinkProps["to"]>;
  items: NavItem[];
}

export const ROLE_ORDER: Role[] = ["citizen", "authority", "admin"];

export const ROLE_NAV: Record<Role, RoleNav> = {
  citizen: {
    label: "Citizen",
    tagline: "Report and follow traffic",
    home: "/citizen",
    items: [
      { label: "Overview", to: "/citizen", icon: LayoutDashboard, exact: true },
      { label: "Traffic map", to: "/citizen/map", icon: Map, exact: false },
      { label: "Report traffic", to: "/citizen/report", icon: TriangleAlert, exact: false },
      { label: "My reports", to: "/citizen/reports", icon: ListChecks, exact: false },
    ],
  },
  authority: {
    label: "Authority",
    tagline: "Verify and manage incidents",
    home: "/authority",
    items: [
      { label: "Overview", to: "/authority", icon: LayoutDashboard, exact: true },
      { label: "Incoming reports", to: "/authority/reports", icon: Inbox, exact: false },
      { label: "Incidents", to: "/authority/incidents", icon: TriangleAlert, exact: false },
      { label: "Closures & diversions", to: "/authority/closures", icon: Construction, exact: false },
      { label: "History", to: "/authority/history", icon: History, exact: false },
    ],
  },
  admin: {
    label: "Admin",
    tagline: "Run the platform",
    home: "/admin",
    items: [
      { label: "Overview", to: "/admin", icon: LayoutDashboard, exact: true },
      { label: "Users", to: "/admin/users", icon: Users, exact: false },
      { label: "Authorities", to: "/admin/authorities", icon: BadgeCheck, exact: false },
      { label: "Cities & regions", to: "/admin/regions", icon: Globe, exact: false },
      { label: "Moderation", to: "/admin/moderation", icon: Flag, exact: false },
      { label: "Analytics", to: "/admin/analytics", icon: ChartColumn, exact: false },
    ],
  },
};
