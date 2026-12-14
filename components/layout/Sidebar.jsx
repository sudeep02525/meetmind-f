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
    <div className="flex h-full flex-col border-r border-slateink/10 bg-white/75 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between border-b border-slateink/10 px-5">
        <Link href="/dashboard" onClick={closeSidebar} className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white shadow-pill">
            M
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-[19px] leading-tight text-slateink">
              {company?.name || "MeetMind"}
            </p>
            <p className="text-[11px] text-muted">MeetMind workspace</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close navigation"
          className="rounded-full p-1.5 text-muted hover:bg-cream hover:text-slateink lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 p-3.5" aria-label="Primary navigation">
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
                "flex items-center justify-between rounded-full px-3.5 py-2.5 text-sm font-medium transition-all duration-200",
                active
                  ? "bg-brand-soft text-brand-dark shadow-sm"
                  : "text-slateink/70 hover:bg-cream/85 hover:text-slateink"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-brand" : "")} />
                <span>{item.label}</span>
              </span>
              {item.badge != null ? (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
                    active ? "bg-white text-brand-dark" : "bg-cream text-slateink/80"
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="p-3.5 pb-16">
        <div className="rounded-2xl border border-slateink/10 bg-cream/70 p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slateink">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-evidence" />
            <span>Evidence-linked workspace</span>
          </div>
          <p className="mt-1 text-[11px] leading-4 text-muted">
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
            className="fixed inset-0 bg-slateink/35 backdrop-blur-[2px]"
            onClick={closeSidebar}
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw]">{content}</aside>
        </div>
      ) : null}
    </>
  );
}
