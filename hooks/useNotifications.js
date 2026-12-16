"use client";

// 1. external libraries
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import {
  getNotifications,
  getUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/services/notificationService";

// 6. utils
import { messageFor } from "@/utils/errors";

// 7. constants
import { NOTIFICATION_POLL_MS } from "@/constants/api.constants";
import { queryKeys } from "@/constants/queryKeys";

export default function useNotifications(filters = {}, options = {}) {
  return useQuery({
    queryKey: queryKeys.notifications(filters),
    queryFn: () => getNotifications(filters),
    placeholderData: (prev) => prev,
    ...options,
  });
}

export function useUnreadCount(enabled = true) {
  return useQuery({
    queryKey: queryKeys.unreadCount,
    queryFn: getUnreadCount,
    enabled,
    refetchInterval: NOTIFICATION_POLL_MS,
    refetchIntervalInBackground: false,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId) => markNotificationRead(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.unreadCount });
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.unreadCount });
      toast.success("All notifications marked as read");
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });
}
