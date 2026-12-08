"use client";

// 1. external libraries
import { useMutation, useQueryClient } from "@tanstack/react-query";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { approveMeeting } from "@/services/meetingService";

// 6. utils
import { messageFor } from "@/utils/errors";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useApproveMeeting(meetingId, projectId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => approveMeeting(meetingId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.meeting(meetingId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.meetingStatus(meetingId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.mom(meetingId) });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.taskSummary });
      if (projectId) {
        queryClient.invalidateQueries({ queryKey: queryKeys.projectDashboard(projectId) });
        queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
        queryClient.invalidateQueries({ queryKey: ["meetings", projectId] });
      }
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.companyDashboard });
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });
}
