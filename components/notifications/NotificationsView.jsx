"use client";

// 1. external libraries
import { useRouter } from "next/navigation";
import { Bell, CheckCheck, CheckCircle2, CheckSquare, FileText, UserPlus } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useNotifications, {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
} from "@/hooks/useNotifications";

// 6. utils
import { messageFor } from "@/utils/errors";
import { formatFeedTime, isTodayIst } from "@/utils/format";

function getIcon(type) {
  if (type === "invite_accepted") return UserPlus;
  if (type === "task_assigned" || type === "task_status_changed" || type === "due_soon") {
    return CheckSquare;
  }
  if (type === "meeting_ready_for_review" || type === "meeting_approved") {
    return FileText;
  }
  return Bell;
}

export default function NotificationsView({ title, subtitle } = {}) {
  const router = useRouter();
  const listQuery = useNotifications({ limit: 50 });
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const items = listQuery.data?.items || [];
  const todayItems = items.filter((n) => isTodayIst(n.createdAt));
  const earlierItems = items.filter((n) => !isTodayIst(n.createdAt));
  const hasUnread = items.some((n) => !n.readAt);

  const handleClick = (item) => {
    if (!item.readAt) {
      markRead.mutate(item._id);
    }
    if (item.link) {
      router.push(item.link);
    }
  };

  const renderGroup = (title, groupItems) => {
    if (groupItems.length === 0) return null;
    return (
      <div className="space-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
          {title}
        </h2>
        <Card className="divide-y divide-line p-0 overflow-hidden">
          {groupItems.map((item) => {
            const Icon = getIcon(item.type);
            const unread = !item.readAt;
            return (
              <button
                key={item._id}
                type="button"
                onClick={() => handleClick(item)}
                className="flex w-full items-start gap-3.5 px-5 py-4 text-left transition-colors hover:bg-cream/60"
              >
                <div className="mt-0.5 shrink-0 rounded-full bg-brand-soft p-2 text-brand-dark">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="text-xs text-muted leading-5">{item.body}</p>
                  <p className="text-[11px] text-muted tabular-nums">
                    {formatFeedTime(item.createdAt)}
                  </p>
                </div>
                {unread ? (
                  <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                ) : null}
              </button>
            );
          })}
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title || "Notifications"}
        subtitle={subtitle || "Task assignments, meeting approvals and team activity."}
        action={
          hasUnread ? (
            <Button
              variant="secondary"
              size="sm"
              icon={CheckCheck}
              loading={markAllRead.isPending}
              onClick={() => markAllRead.mutate()}
            >
              Mark all as read
            </Button>
          ) : null
        }
      />

      {listQuery.isLoading ? (
        <Skeleton variant="table-row" count={4} />
      ) : listQuery.isError ? (
        <ErrorState
          message={messageFor(listQuery.error)}
          onRetry={() => listQuery.refetch()}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={CheckCircle2}
          title="You are all caught up"
          description="Notifications will appear here when meetings are ready for review or tasks are assigned."
        />
      ) : (
        <div className="space-y-6">
          {renderGroup("Today", todayItems)}
          {renderGroup("Earlier", earlierItems)}
        </div>
      )}
    </div>
  );
}
