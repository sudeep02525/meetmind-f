"use client";

// 1. external libraries
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

// 4. store
import useAuthStore from "@/store/authStore";

// 5. services
import { getMe } from "@/services/authService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function useAuth({ required = true } = {}) {
  const router = useRouter();
  const { user, company, memberships, hydrated, signingOut, setSession, clear } = useAuthStore();

  const query = useQuery({
    queryKey: queryKeys.me,
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
    enabled: !signingOut,
  });

  useEffect(() => {
    if (signingOut) return;
    if (query.isSuccess && query.data?.user) {
      setSession(query.data);
    } else if (query.isSuccess && !query.data?.user) {
      clear();
      if (required) {
        router.replace("/login");
      }
    }
    if (query.isError && query.error?.status !== 0) {
      clear();
      if (required) {
        router.replace("/login");
      }
    }
  }, [
    signingOut,
    query.isSuccess,
    query.isError,
    query.data,
    query.error,
    required,
    setSession,
    clear,
    router,
  ]);

  return {
    user,
    company,
    memberships,
    hydrated,
    isLoading: query.isLoading,
    error: query.isError ? query.error : null,
    refetch: query.refetch,
  };
}
