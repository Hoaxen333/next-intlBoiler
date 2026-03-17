import { useTranslations } from "next-intl";
import {
  Users,
  DollarSign,
  FolderKanban,
  ListChecks,
} from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        {/* ── Top header bar ────────────────────────────────── */}
        <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-background/80 px-4 backdrop-blur-xl">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex-1" />
          <LanguageSwitcher />
        </header>

        {/* ── Page content ──────────────────────────────────── */}
        <main className="flex-1 p-4 sm:p-6">
          <DashboardContent />
        </main>
      </SidebarInset>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Dashboard demo content                                            */
/* ------------------------------------------------------------------ */

const stats = [
  {
    key: "totalUsers" as const,
    value: "2,847",
    change: "+12.5%",
    icon: Users,
    gradient: "from-blue-500/15 to-blue-600/5",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    key: "revenue" as const,
    value: "$48.2K",
    change: "+8.2%",
    icon: DollarSign,
    gradient: "from-emerald-500/15 to-emerald-600/5",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "activeProjects" as const,
    value: "24",
    change: "+3.1%",
    icon: FolderKanban,
    gradient: "from-violet-500/15 to-violet-600/5",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    key: "pendingTasks" as const,
    value: "16",
    change: "-2.4%",
    icon: ListChecks,
    gradient: "from-amber-500/15 to-amber-600/5",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
];

function DashboardContent() {
  const t = useTranslations("Dashboard");

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("welcome")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("welcomeDesc")}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isPositive = stat.change.startsWith("+");
          return (
            <div
              key={stat.key}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:shadow-lg hover:shadow-black/5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t(stat.key)}
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-xs font-medium",
                      isPositive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-500 dark:text-red-400",
                    )}
                  >
                    {stat.change}
                  </p>
                </div>
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br",
                    stat.gradient,
                    stat.iconColor,
                  )}
                >
                  <Icon className="size-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
