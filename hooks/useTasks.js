"use client";

// 1. external libraries
import { useQuery } from "@tanstack/react-query";

// 5. services
import { getTasks, getTaskSummary } from "@/services/taskService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useTasks(filters = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.tasks(filters),
    queryFn: () => getTasks(filters),
    placeholderData: (prev) => prev,
    ...options,
  });
}

export function useTaskSummary(options = {}) {
  return useQuery({
    queryKey: queryKeys.taskSummary,
    queryFn: getTaskSummary,
    ...options,
  });
}
