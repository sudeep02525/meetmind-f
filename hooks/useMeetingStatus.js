"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getMeetingStatus } from "@/services/meetingService";

// 7. constants
import { POLL_INTERVAL_MS } from "@/constants/api.constants";
import { MEETING_STATUS, MEETING_TERMINAL_STATUSES } from "@/constants/meeting.constants";
import { queryKeys } from "@/constants/queryKeys";

export default function useMeetingStatus(meetingId, initialStatus) {
  return useQuery({
    queryKey: queryKeys.meetingStatus(meetingId),
    queryFn: () => getMeetingStatus(meetingId),
    enabled: Boolean(meetingId),
    initialData: initialStatus ? { status: initialStatus } : undefined,
    initialDataUpdatedAt: 0,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (!status || status === MEETING_STATUS.DRAFT) return false;
      return MEETING_TERMINAL_STATUSES.includes(status) ? false : POLL_INTERVAL_MS;
    },
    refetchIntervalInBackground: false,
  });
}
