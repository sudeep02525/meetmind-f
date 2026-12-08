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

export default function Sidebar() {
  const pathname = usePathname();
  const { user, company } = useAuthStore();
  const { sidebarOpen, closeSidebar } = useUiStore();
  const summaryQuery = useTaskSummary({ enabled: Boolean(user) });

  const admin = isCompanyAdmin(user);
  const myOpenTasks = summaryQuery.data?.myOpenTasks ?? summaryQuery.data?.openTasks;

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/projects", label: "Projects", icon: FolderKanban },
    {
      href: "/tasks",
      label: "My tasks",
      icon: CheckSquare,
      badge: typeof myOpenTasks === "number" && myOpenTasks > 0 ? myOpenTasks : null,
    },
    { href: "/notifications", label: "Notifications", icon: Bell },
  ];

  if (admin) {
    navItems.push({ href: "/team", label: "Team", icon: Users });
    navItems.push({ href: "/settings", label: "Settings", icon: Settings });
  }

  const content = (
    <div className="flex h-full flex-col border-r border-line bg-surface">
      <div className="flex h-16 items-center justify-between border-b border-line px-5">
        <Link href="/dashboard" onClick={closeSidebar} className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-control bg-primary text-sm font-bold text-white shrink-0">
            M
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">
              {company?.name || "MeetMind"}
            </p>
            <p className="text-[11px] text-muted">MeetMind workspace</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close navigation"
          className="rounded-control p-1 text-muted hover:bg-slate-100 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
        {navItems.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeSidebar}
              className={cn(
                "flex items-center justify-between rounded-control px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary-soft text-primary-dark"
                  : "text-muted hover:bg-slate-100 hover:text-ink"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.badge != null ? (
                <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-ink tabular-nums">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-60">
        {content}
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={closeSidebar}
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full">{content}</aside>
        </div>
      ) : null}
    </>
  );
}
