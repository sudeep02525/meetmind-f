import RoleGuard from "@/components/layout/RoleGuard";

export default function AdminLayout({ children }) {
  return <RoleGuard allowedRoles={["company_admin"]}>{children}</RoleGuard>;
}
