"use client";

// 2. components
import Badge from "./Badge";

// 7. constants
import { PROJECT_ROLE_LABELS, USER_ROLE_LABELS } from "@/constants/roles.constants";

export default function RoleBadge({ role }) {
  const label = USER_ROLE_LABELS[role] || PROJECT_ROLE_LABELS[role] || role || "Member";
  const tone = role === "company_admin" || role === "manager" ? "primary" : "neutral";
  return <Badge tone={tone}>{label}</Badge>;
}
