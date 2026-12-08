"use client";

// 1. external libraries
import { useMutation, useQueryClient } from "@tanstack/react-query";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { updateInsights } from "@/services/meetingService";

// 6. utils
import { messageFor } from "@/utils/errors";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useInsights(meetingId, { silentSuccess = false } = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => updateInsights(meetingId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.meeting(meetingId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.mom(meetingId) });
      if (!silentSuccess) {
        toast.success("Draft saved");
      }
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });
}
