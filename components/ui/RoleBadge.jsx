"use client";

// 1. external libraries
import { ShieldCheck, User } from "lucide-react";

// 2. components
import Badge from "./Badge";

// 7. constants
import { PROJECT_ROLE_LABELS, USER_ROLE_LABELS } from "@/constants/roles.constants";

export default function RoleBadge({ role }) {
  const label = USER_ROLE_LABELS[role] || PROJECT_ROLE_LABELS[role] || role || "Member";
  const isLeader =
    role === "company_admin" ||
    role === "project_manager" ||
    role === "admin" ||
    role === "manager";
  const tone = isLeader ? "primary" : "neutral";
  return (
    <Badge tone={tone} icon={isLeader ? ShieldCheck : User}>
      {label}
    </Badge>
  );
}
