"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getTranscript } from "@/services/meetingService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useTranscript(meetingId, enabled = true) {
  return useQuery({
    queryKey: queryKeys.transcript(meetingId),
    queryFn: () => getTranscript(meetingId),
    enabled: Boolean(meetingId) && Boolean(enabled),
  });
}
