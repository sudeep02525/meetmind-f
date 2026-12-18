import RoleGuard from "@/components/layout/RoleGuard";

export default function ManagerLayout({ children }) {
  return <RoleGuard allowedRoles={["project_manager"]}>{children}</RoleGuard>;
}
