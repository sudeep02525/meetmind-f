"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Bell, CheckSquare, FileText, UserPlus } from "lucide-react";

// 3. hooks
import useNotifications, {
  useMarkNotificationRead,
  useUnreadCount,
} from "@/hooks/useNotifications";
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { formatFeedTime } from "@/utils/format";

function getNotificationIcon(type) {
  if (type === "invite_accepted") return UserPlus;
  if (type === "task_assigned" || type === "task_status_changed" || type === "due_soon") {
    return CheckSquare;
  }
  if (type === "meeting_ready_for_review" || type === "meeting_approved") {
    return FileText;
  }
  return Bell;
}

export default function NotificationBell() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const badgeRef = useRef(null);
  const prevCountRef = useRef(0);
  const reduced = useReducedMotion();

  const unreadQuery = useUnreadCount(true);
  const listQuery = useNotifications({ limit: 5 });
  const markRead = useMarkNotificationRead();

  const unreadCount = Number(
    unreadQuery.data?.count ?? unreadQuery.data?.unreadCount ?? 0
  );

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  useEffect(() => {
    if (unreadCount > 0 && unreadCount !== prevCountRef.current && badgeRef.current && !reduced) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 1.3 },
        { scale: 1, duration: 0.25, ease: "back.out(2)" }
      );
    }
    prevCountRef.current = unreadCount;
  }, [unreadCount, reduced]);

  const items = listQuery.data?.items?.slice(0, 5) || [];

  const handleOpenItem = async (item) => {
    setOpen(false);
    if (!item.readAt) {
      markRead.mutate(item._id);
    }
    if (item.link) {
      router.push(item.link);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        aria-expanded={open}
        className="relative flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-transparent text-slate-600 transition-colors hover:border-slate-200 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <Bell className="h-4 w-4" aria-hidden="true" />
        {unreadCount > 0 ? (
          <span
            ref={badgeRef}
            className="absolute right-1 top-1 sm:-right-0.5 sm:-top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white tabular-nums"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-card border border-slate-200 bg-white shadow-glass sm:w-96">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <span className="text-sm font-semibold text-slate-900">Notifications</span>
            <Link
              href="/notifications"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-primary hover:text-primary-dark"
            >
              View all
            </Link>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-200">
            {listQuery.isLoading ? (
              <div className="px-4 py-6 text-center text-xs text-slate-500">
                Loading notifications...
              </div>
            ) : items.length === 0 ? (
              <div className="px-4 py-6 text-center text-xs text-slate-500">
                You are all caught up.
              </div>
            ) : (
              items.map((item) => {
                const Icon = getNotificationIcon(item.type);
                const unread = !item.readAt;
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => handleOpenItem(item)}
                    className="flex min-h-[44px] w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50"
                  >
                    <div className="mt-0.5 shrink-0 rounded-full bg-primary-soft p-1.5 text-primary-dark">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-900 line-clamp-1">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">
                        {item.body}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
                        {formatFeedTime(item.createdAt)}
                      </p>
                    </div>
                    {unread ? (
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
