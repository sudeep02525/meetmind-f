"use client";

// 1. external libraries
import { useRouter } from "next/navigation";

// 2. components
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import StatusPill from "@/components/ui/StatusPill";

// 6. utils
import { formatCount, formatDate, formatDuration } from "@/utils/format";

// 7. constants
import { MEETING_PROCESSING_STATUSES } from "@/constants/meeting.constants";

export default function MeetingCard({ meeting }) {
  const router = useRouter();
  const isProcessing = MEETING_PROCESSING_STATUSES.includes(meeting.status);

  return (
    <Card
      hoverable
      onClick={() => router.push(`/meetings/${meeting._id}`)}
      className="cursor-pointer space-y-3"
    >
      <div className="flex items-start justify-between gap-2">
        <h3
          title={meeting.title}
          className="font-editorial line-clamp-2 text-[19px] font-normal leading-snug text-slate-900"
        >
          {meeting.title}
        </h3>
        <StatusPill status={meeting.status} kind="meeting" size="sm" pulse={isProcessing} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <div className="flex items-center gap-3 tabular-nums">
          <span>{formatDate(meeting.meetingDate || meeting.createdAt)}</span>
          <span className="font-mono">{formatDuration(meeting.durationSec)}</span>
        </div>

        <div className="flex items-center gap-2">
          {isProcessing ? (
            <span className="text-info font-medium">Working...</span>
          ) : (
            <Badge tone="neutral" className="tabular-nums">
              {formatCount(meeting.taskCount ?? 0, "task")}
            </Badge>
          )}
          {meeting.createdBy?.name ? (
            <Avatar
              name={meeting.createdBy.name}
              src={meeting.createdBy.avatarUrl}
              size="xs"
            />
          ) : null}
        </div>
      </div>
    </Card>
  );
}
