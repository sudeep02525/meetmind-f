"use client";

// 1. external libraries
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

// 2. components
import MeetingCard from "./MeetingCard";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import StatusPill from "@/components/ui/StatusPill";

// 3. hooks
import useMeetingStatus from "@/hooks/useMeetingStatus";

// 6. utils
import { formatCount, formatDate, formatDuration } from "@/utils/format";

// 7. constants
import {
  MEETING_PROCESSING_STATUSES,
  MEETING_TERMINAL_STATUSES,
} from "@/constants/meeting.constants";

function ProcessingRowWatcher({ meetingId, initialStatus, projectId }) {
  const queryClient = useQueryClient();
  const statusQuery = useMeetingStatus(meetingId, initialStatus);
  const currentStatus = statusQuery.data?.status;

  useEffect(() => {
    if (currentStatus && MEETING_TERMINAL_STATUSES.includes(currentStatus)) {
      queryClient.invalidateQueries({ queryKey: ["meetings", projectId] });
      queryClient.invalidateQueries({ queryKey: ["project", "dashboard", projectId] });
    }
  }, [currentStatus, projectId, queryClient]);

  return null;
}

export default function MeetingList({ meetings = [], projectId }) {
  const router = useRouter();
  const processingMeetings = meetings.filter((m) =>
    MEETING_PROCESSING_STATUSES.includes(m.status)
  );

  return (
    <>
      {processingMeetings.map((m) => (
        <ProcessingRowWatcher
          key={`watch-${m._id}`}
          meetingId={m._id}
          initialStatus={m.status}
          projectId={projectId}
        />
      ))}

      <div className="hidden overflow-x-auto rounded-card border border-white/85 bg-white/90 shadow-card md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-cream/75 text-xs font-medium text-muted">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Duration</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Tasks</th>
              <th className="px-5 py-3 text-right">Owner</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {meetings.map((meeting) => {
              const isProcessing = MEETING_PROCESSING_STATUSES.includes(meeting.status);
              return (
                <tr
                  key={meeting._id}
                  onClick={() => router.push(`/meetings/${meeting._id}`)}
                  className="cursor-pointer transition-colors hover:bg-cream/55"
                >
                  <td className="px-5 py-3.5 max-w-xs">
                    <Link
                      href={`/meetings/${meeting._id}`}
                      onClick={(e) => e.stopPropagation()}
                      title={meeting.title}
                      className="font-medium text-ink hover:text-primary line-clamp-1"
                    >
                      {meeting.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted tabular-nums whitespace-nowrap">
                    {formatDate(meeting.meetingDate || meeting.createdAt)}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-muted tabular-nums whitespace-nowrap">
                    {formatDuration(meeting.durationSec)}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <StatusPill
                        status={meeting.status}
                        kind="meeting"
                        size="sm"
                        pulse={isProcessing}
                      />
                      {isProcessing ? (
                        <span className="text-xs font-medium text-info">Working...</span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right tabular-nums">
                    <Badge tone="neutral">
                      {formatCount(meeting.taskCount ?? 0, "task")}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      {meeting.createdBy?.name ? (
                        <Avatar
                          name={meeting.createdBy.name}
                          src={meeting.createdBy.avatarUrl}
                          size="xs"
                        />
                      ) : (
                        <span className="text-xs text-muted">—</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {meetings.map((meeting) => (
          <MeetingCard key={meeting._id} meeting={meeting} />
        ))}
      </div>
    </>
  );
}
