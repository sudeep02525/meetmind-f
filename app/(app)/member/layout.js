import RoleGuard from "@/components/layout/RoleGuard";

export default function MemberLayout({ children }) {
  return <RoleGuard allowedRoles={["member"]}>{children}</RoleGuard>;
}
