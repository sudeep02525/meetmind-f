"use client";

// 1. external libraries
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  History,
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
import { isCompanyAdmin, isProjectManager } from "@/utils/permissions";

function useNavItems() {
  const { user } = useAuthStore();
  const summaryQuery = useTaskSummary({ enabled: Boolean(user) });

  const admin = isCompanyAdmin(user);
  const teamAccess = admin || isProjectManager(user);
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
    { href: "/history", label: "MOM history", shortLabel: "History", icon: History },
    { href: "/notifications", label: "Notifications", shortLabel: "Alerts", icon: Bell },
  ];

  if (teamAccess) {
    navItems.push({ href: "/team", label: "Team", shortLabel: "Team", icon: Users });
  }

  if (admin) {
    navItems.push({ href: "/settings", label: "Settings", shortLabel: "Settings", icon: Settings });
  }

  return navItems;
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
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
              onTouchStart={() => router.prefetch(item.href)}
              onMouseEnter={() => router.prefetch(item.href)}
              className={cn(
                "relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500/40",
                active ? "text-[#0F243D]" : "text-slate-600 hover:text-slate-900"
              )}
            >
              <span className="relative">
                <Icon className={cn("h-5 w-5", active ? "text-sky-600" : "")} aria-hidden="true" />
                {item.badge != null ? (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0F243D] px-1 text-[10px] font-semibold text-white tabular-nums">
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
  const router = useRouter();
  const { company } = useAuthStore();
  const { sidebarOpen, closeSidebar } = useUiStore();
  const navItems = useNavItems();
  const prefetchedRef = useRef(false);

  // Warm up sidebar routes one by one so clicking tabs feels instant even in dev mode
  useEffect(() => {
    if (prefetchedRef.current || navItems.length === 0) return undefined;
    prefetchedRef.current = true;
    const timers = navItems.map((item, idx) =>
      setTimeout(() => {
        if (item.href !== pathname) router.prefetch(item.href);
      }, 300 + idx * 250)
    );
    return () => timers.forEach(clearTimeout);
  }, [navItems, pathname, router]);

  const content = (
    <div className="flex h-full flex-col border-r border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between border-b border-slate-200/80 px-5">
        <Link
          href="/dashboard"
          onClick={closeSidebar}
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F243D] text-sm font-bold text-white shadow-sm">
            M
          </div>
          <div className="min-w-0">
            <p className="font-editorial truncate text-[19px] font-medium leading-tight text-slate-900">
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
              onMouseEnter={() => router.prefetch(item.href)}
              onFocus={() => router.prefetch(item.href)}
              onClick={closeSidebar}
              className={cn(
                "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-120",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                active
                  ? "bg-[#E6F1FA] text-[#0F243D]"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-sky-600" : "")} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {item.badge != null ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
                    active ? "bg-white text-[#0F243D] shadow-sm" : "bg-slate-100 text-slate-700"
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
        <div className="rounded-2xl border border-sky-200/70 bg-gradient-to-br from-[#EEF6FC] to-white p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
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
