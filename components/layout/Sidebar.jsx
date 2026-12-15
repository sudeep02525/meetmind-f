"use client";

// 1. external libraries
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

// 3. hooks
import { useTaskSummary } from "@/hooks/useTasks";

// 4. store
import useAuthStore from "@/store/authStore";
import useUiStore from "@/store/uiStore";

// 6. utils
import { cn } from "@/utils/cn";
import { isCompanyAdmin } from "@/utils/permissions";

function useNavItems() {
  const { user } = useAuthStore();
  const summaryQuery = useTaskSummary({ enabled: Boolean(user) });

  const admin = isCompanyAdmin(user);
  const myOpenTasks = summaryQuery.data?.myOpenTasks ?? summaryQuery.data?.openTasks;

  const navItems = [
    { href: "/dashboard", label: "Dashboard", shortLabel: "Home", icon: LayoutDashboard },
    { href: "/projects", label: "Projects", shortLabel: "Projects", icon: FolderKanban },
    {
      href: "/tasks",
      label: "My tasks",
      shortLabel: "Tasks",
      icon: CheckSquare,
      badge: typeof myOpenTasks === "number" && myOpenTasks > 0 ? myOpenTasks : null,
    },
    { href: "/notifications", label: "Notifications", shortLabel: "Alerts", icon: Bell },
  ];

  if (admin) {
    navItems.push({ href: "/team", label: "Team", shortLabel: "Team", icon: Users });
    navItems.push({ href: "/settings", label: "Settings", shortLabel: "Settings", icon: Settings });
  }

  return navItems;
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const navItems = useNavItems().slice(0, 4);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-4">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50",
                active ? "text-primary" : "text-slate-600 hover:text-slate-900"
              )}
            >
              <span className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {item.badge != null ? (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white tabular-nums">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                ) : null}
              </span>
              <span className="truncate">{item.shortLabel}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const { company } = useAuthStore();
  const { sidebarOpen, closeSidebar } = useUiStore();
  const navItems = useNavItems();

  const content = (
    <div className="flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
        <Link
          href="/dashboard"
          onClick={closeSidebar}
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white shadow-sm">
            M
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold leading-tight text-slate-900">
              {company?.name || "MeetMind"}
            </p>
            <p className="text-[11px] text-slate-500">MeetMind workspace</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close navigation"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeSidebar}
              className={cn(
                "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-120",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                active
                  ? "bg-primary-soft text-primary-dark"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-primary" : "")} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {item.badge != null ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
                    active ? "bg-white text-primary-dark" : "bg-slate-100 text-slate-700"
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-900">
            <ShieldCheck className="h-4 w-4 shrink-0 text-evidence" aria-hidden="true" />
            <span>Evidence-linked workspace</span>
          </div>
          <p className="mt-1 text-[11px] leading-4 text-slate-500">
            Consent recorded · Audio stays project-scoped
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {content}
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={closeSidebar}
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw]">{content}</aside>
        </div>
      ) : null}
    </>
  );
}
