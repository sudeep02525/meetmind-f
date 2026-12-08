"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getProjectMeetings } from "@/services/meetingService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useMeetings(projectId, filters = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.meetings(projectId, filters),
    queryFn: () => getProjectMeetings(projectId, filters),
    enabled: Boolean(projectId),
    placeholderData: (prev) => prev,
    ...options,
  });
}
