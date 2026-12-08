"use client";

// 1. external libraries
import { useMutation, useQueryClient } from "@tanstack/react-query";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { createTask, deleteTask, patchTaskStatus, updateTask } from "@/services/taskService";

// 6. utils
import { messageFor } from "@/utils/errors";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

function recount(items, id, nextStatus) {
  const counts = { todo: 0, in_progress: 0, blocked: 0, done: 0 };
  for (const item of items) {
    const status = item._id === id ? nextStatus : item.status;
    if (status in counts) {
      counts[status] += 1;
    }
  }
  return counts;
}

export function usePatchTaskStatus(filters = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) => patchTaskStatus(id, { status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasks(filters) });
      const previous = queryClient.getQueryData(queryKeys.tasks(filters));

      queryClient.setQueryData(queryKeys.tasks(filters), (old) => {
        if (!old || !Array.isArray(old.items)) return old;
        return {
          ...old,
          items: old.items.map((t) => (t._id === id ? { ...t, status } : t)),
          meta: old.meta
            ? { ...old.meta, counts: recount(old.items, id, status) }
            : old.meta,
        };
      });

      return { previous };
    },
    onError: (error, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(queryKeys.tasks(filters), ctx.previous);
      }
      toast.error(messageFor(error) || "Could not move the task");
    },
    onSettled: (_data, _error, vars) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.taskSummary });
      queryClient.invalidateQueries({ queryKey: queryKeys.companyDashboard });
      if (vars?.id) {
        queryClient.invalidateQueries({ queryKey: queryKeys.task(vars.id) });
      }
    },
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => createTask(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.taskSummary });
      const projectId = data?.task?.project?._id || data?.project?._id || data?.projectId;
      if (projectId) {
        queryClient.invalidateQueries({ queryKey: queryKeys.projectDashboard(projectId) });
        queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      }
      toast.success("Task created");
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });
}

export default function useUpdateTask() {
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateTask(id, payload),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.taskSummary });
      queryClient.invalidateQueries({ queryKey: queryKeys.companyDashboard });
      if (vars?.id) {
        queryClient.invalidateQueries({ queryKey: queryKeys.task(vars.id) });
      }
      toast.success("Task updated");
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.taskSummary });
      queryClient.invalidateQueries({ queryKey: queryKeys.companyDashboard });
      toast.success("Task deleted");
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });

  return {
    updateTask: updateMutation,
    deleteTask: deleteMutation,
  };
}
