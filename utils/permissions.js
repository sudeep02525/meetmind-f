export const isCompanyAdmin = (user) => user?.role === "company_admin";

export const isProjectManager = (user) => user?.role === "project_manager";

export const rolePrefixForRole = (role) => {
  if (role === "company_admin") return "/admin";
  if (role === "project_manager") return "/manager";
  return "/member";
};

export const dashboardPathForRole = (role) => `${rolePrefixForRole(role)}/dashboard`;

export const rolePathForRole = (role, subPath = "/dashboard") => {
  const normalized = subPath.startsWith("/") ? subPath : `/${subPath}`;
  return `${rolePrefixForRole(role)}${normalized}`;
};

export const canCreateProject = (user) => isCompanyAdmin(user) || isProjectManager(user);

export const canManageTeam = (user) => isCompanyAdmin(user) || isProjectManager(user);

export const projectRole = (memberships, projectId, fallbackRole = null) =>
  memberships?.find((m) => m.projectId === projectId)?.role || fallbackRole || null;

export const canManageProject = (user, memberships, projectId, fallbackRole = null) => {
  const role = projectRole(memberships, projectId, fallbackRole);
  return (
    isCompanyAdmin(user) ||
    (isProjectManager(user) && Boolean(role)) ||
    role === "manager" ||
    role === "admin"
  );
};

export const canReviewMeeting = (user, memberships, projectId, fallbackRole = null) =>
  canManageProject(user, memberships, projectId, fallbackRole);

export const canCreateMeeting = (user, memberships, projectId, fallbackRole = null) =>
  isCompanyAdmin(user) || Boolean(projectRole(memberships, projectId, fallbackRole));

export const canEditTask = (user, memberships, task) => {
  const taskProjectId = task?.project?._id || task?.projectId;
  const taskAssigneeId = task?.assignee?._id || task?.assigneeId;
  return (
    canManageProject(user, memberships, taskProjectId) ||
    Boolean(user?._id && taskAssigneeId === user._id)
  );
};

export const canDeleteTask = (user, memberships, task) => {
  const taskProjectId = task?.project?._id || task?.projectId;
  return canManageProject(user, memberships, taskProjectId);
};
