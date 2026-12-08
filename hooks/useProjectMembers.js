"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getProjectMembers } from "@/services/projectService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useProjectMembers(projectId, options = {}) {
  return useQuery({
    queryKey: queryKeys.projectMembers(projectId),
    queryFn: () => getProjectMembers(projectId),
    enabled: Boolean(projectId),
    ...options,
  });
}
