"use client";

import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  ListChecks,
  MessageSquare,
  Settings,
  HelpCircle,
  LogOut,
  Hexagon,
  PersonStandingIcon,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";

/* ------------------------------------------------------------------ */
/*  Navigation config — edit this to customise per project            */
/* ------------------------------------------------------------------ */

type NavItem = {
  key: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

type NavGroup = {
  titleKey: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    titleKey: "main",
    items: [
      { key: "dashboard", href: "/", icon: LayoutDashboard },
      { key: "analytics", href: "/analytics", icon: BarChart3 },
    ],
  },
  {
    titleKey: "workspace",
    items: [
      { key: "projects", href: "/projects", icon: FolderKanban },
      { key: "tasks", href: "/tasks", icon: ListChecks },
      { key: "messages", href: "/messages", icon: MessageSquare, badge: "3" },
      {key:"customers",href:"/customers",icon: PersonStandingIcon}
    ],
  },
  {
    titleKey: "other",
    items: [
      { key: "settings", href: "/settings", icon: Settings },
      { key: "help", href: "/help", icon: HelpCircle },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function AppSidebar() {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      {/* ── Header ──────────────────────────────────────────── */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Hexagon className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">{t("appName")}</span>
                  <span className="text-xs text-sidebar-foreground/50">
                    v0.0.1
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ── Navigation ────────────────────────────────────────── */}
      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.titleKey}>
            <SidebarGroupLabel>{t(group.titleKey)}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <SidebarMenuItem key={item.key}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={t(item.key)}
                      >
                        <Link href={item.href}>
                          <Icon />
                          <span>{t(item.key)}</span>
                        </Link>
                      </SidebarMenuButton>
                      {item.badge && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* ── Footer ────────────────────────────────────────────── */}
      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip={t("userName")}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-full bg-gradient-to-br from-sidebar-primary to-sidebar-primary/60 text-sm font-bold text-sidebar-primary-foreground">
                MI
              </div>
              <div className="flex flex-col gap-0.5 overflow-hidden leading-none">
                <span className="truncate text-sm font-semibold">
                  {t("userName")}
                </span>
                <span className="truncate text-xs text-sidebar-foreground/50">
                  {t("userRole")}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={t("logout")}
              className="text-sidebar-foreground/50 hover:text-destructive"
            >
              <LogOut />
              <span>{t("logout")}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      {/* ── Rail (drag to expand/collapse) ──────────────────── */}
      <SidebarRail />
    </Sidebar>
  );
}
