"use client";

// 4. store
import useAuthStore from "@/store/authStore";

// 6. utils
import * as perms from "@/utils/permissions";

export default function usePermission(projectId) {
  const { user, memberships } = useAuthStore();

  return {
    isAdmin: perms.isCompanyAdmin(user),
    isProjectManager: perms.isProjectManager(user),
    rolePrefix: perms.rolePrefixForRole(user?.role),
    dashboardPath: perms.dashboardPathForRole(user?.role),
    canCreateProject: perms.canCreateProject(user),
    canManageTeam: perms.canManageTeam(user),
    myProjectRole: perms.projectRole(memberships, projectId),
    canManageProject: perms.canManageProject(user, memberships, projectId),
    canReviewMeeting: perms.canReviewMeeting(user, memberships, projectId),
    canCreateMeeting: perms.canCreateMeeting(user, memberships, projectId),
    canEditTask: (task) => perms.canEditTask(user, memberships, task),
    canDeleteTask: (task) => perms.canDeleteTask(user, memberships, task),
  };
}
