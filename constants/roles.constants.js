export const USER_ROLE = {
  COMPANY_ADMIN: "company_admin",
  PROJECT_MANAGER: "project_manager",
  MEMBER: "member",
};

export const USER_ROLE_LABELS = {
  company_admin: "Company Admin",
  project_manager: "Project Manager",
  member: "Member",
};

export const PROJECT_ROLE = {
  ADMIN: "admin",
  MANAGER: "manager",
  MEMBER: "member",
};

export const PROJECT_ROLE_LABELS = {
  admin: "Admin",
  manager: "Manager",
  member: "Member",
};

export const USER_STATUS = {
  INVITED: "invited",
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const USER_STATUS_META = {
  invited: { label: "Invited", tone: "warning" },
  active: { label: "Active", tone: "success" },
  inactive: { label: "Inactive", tone: "muted" },
};
