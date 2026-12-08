"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getMom } from "@/services/meetingService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useMom(meetingId, enabled = true) {
  return useQuery({
    queryKey: queryKeys.mom(meetingId),
    queryFn: () => getMom(meetingId),
    enabled: Boolean(meetingId) && Boolean(enabled),
  });
}
