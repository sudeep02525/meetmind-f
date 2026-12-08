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
  const { user, company, memberships, hydrated, setSession, clear } = useAuthStore();

  const query = useQuery({
    queryKey: queryKeys.me,
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (query.isSuccess && query.data) {
      setSession(query.data);
    }
    if (query.isError) {
      clear();
      if (required) {
        router.replace("/login");
      }
    }
  }, [query.isSuccess, query.isError, query.data, required, setSession, clear, router]);

  return {
    user,
    company,
    memberships,
    hydrated,
    isLoading: query.isLoading,
    refetch: query.refetch,
  };
}
