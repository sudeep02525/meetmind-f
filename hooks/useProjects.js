"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getProjects } from "@/services/projectService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useProjects(filters = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.projects(filters),
    queryFn: () => getProjects(filters),
    placeholderData: (prev) => prev,
    ...options,
  });
}
