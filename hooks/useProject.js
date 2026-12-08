"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getProject } from "@/services/projectService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useProject(projectId) {
  return useQuery({
    queryKey: queryKeys.project(projectId),
    queryFn: () => getProject(projectId),
    enabled: Boolean(projectId),
  });
}
