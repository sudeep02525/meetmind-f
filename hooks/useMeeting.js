"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getMeeting } from "@/services/meetingService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useMeeting(meetingId) {
  return useQuery({
    queryKey: queryKeys.meeting(meetingId),
    queryFn: () => getMeeting(meetingId),
    enabled: Boolean(meetingId),
  });
}
