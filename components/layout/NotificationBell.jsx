"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, CheckSquare, FileText, UserPlus } from "lucide-react";

// 3. hooks
import useNotifications, {
  useMarkNotificationRead,
  useUnreadCount,
} from "@/hooks/useNotifications";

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

  const unreadQuery = useUnreadCount(true);
  const listQuery = useNotifications({ limit: 5 });
  const markRead = useMarkNotificationRead();

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const unreadCount = Number(
    unreadQuery.data?.count ?? unreadQuery.data?.unreadCount ?? 0
  );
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
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-muted transition-colors hover:border-slateink/10 hover:bg-white/80 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white tabular-nums">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-[22px] border border-white/85 bg-white/95 shadow-glass backdrop-blur-xl sm:w-96">
          <div className="flex items-center justify-between border-b border-slateink/10 px-4 py-3">
            <span className="font-display text-lg text-slateink">Notifications</span>
            <Link
              href="/notifications"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-brand hover:text-brand-dark"
            >
              View all
            </Link>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-line">
            {listQuery.isLoading ? (
              <div className="px-4 py-6 text-center text-xs text-muted">
                Loading notifications...
              </div>
            ) : items.length === 0 ? (
              <div className="px-4 py-6 text-center text-xs text-muted">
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
                    className="flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-cream/60"
                  >
                    <div className="mt-0.5 shrink-0 rounded-full bg-brand-soft p-1.5 text-brand-dark">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-ink line-clamp-1">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted line-clamp-2">
                        {item.body}
                      </p>
                      <p className="mt-1 text-[11px] text-muted tabular-nums">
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
