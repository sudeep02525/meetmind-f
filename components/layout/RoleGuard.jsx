"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import useAuthStore from "@/store/authStore";
import { dashboardPathForRole } from "@/utils/permissions";

export default function RoleGuard({ allowedRoles = [], children }) {
  const router = useRouter();
  const { user, hydrated } = useAuthStore();

  const isAuthorized =
    hydrated &&
    Boolean(user) &&
    (allowedRoles.length === 0 || allowedRoles.includes(user.role));

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      router.replace(dashboardPathForRole(user.role));
    }
  }, [allowedRoles, hydrated, router, user]);

  if (!isAuthorized) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
      </div>
    );
  }

  return children;
}
