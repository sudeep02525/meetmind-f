"use client";

// 1. external libraries
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// 2. components
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import RoleBadge from "@/components/ui/RoleBadge";

// 6. utils
import { formatCount } from "@/utils/format";

export default function ProjectCard({ project }) {
  const members = project.members || project.previewMembers || [];
  const memberCount = project.memberCount ?? members.length;
  const visibleMembers = members.slice(0, 3);
  const extraCount = Math.max(0, memberCount - visibleMembers.length);
  const openTasks = project.openTaskCount ?? project.counts?.openTasks ?? 0;

  return (
    <Link href={`/projects/${project._id}`} className="group block h-full">
      <Card hoverable className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge tone="primary" className="font-mono tracking-wide">
              {project.key}
            </Badge>
            <div className="flex items-center gap-1.5">
              {project.status === "archived" ? (
                <Badge tone="muted">Archived</Badge>
              ) : project.myRole ? (
                <RoleBadge role={project.myRole} />
              ) : null}
              <ArrowUpRight className="h-4 w-4 text-slate-300 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F243D]" />
            </div>
          </div>

          <div>
            <h3
              title={project.name}
              className="font-editorial line-clamp-1 text-[21px] font-normal leading-snug text-slate-900"
            >
              {project.name}
            </h3>
            <p
              title={project.description || ""}
              className="mt-1.5 min-h-[2.5rem] line-clamp-2 text-[13px] leading-5 text-slate-500"
            >
              {project.description || "No project description added yet."}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 pt-3">
          <div className="flex items-center">
            {visibleMembers.length > 0 ? (
              <div className="flex -space-x-2">
                {visibleMembers.map((m, idx) => (
                  <Avatar
                    key={m._id || m.userId || idx}
                    name={m.name || m.user?.name || "Member"}
                    src={m.avatarUrl || m.user?.avatarUrl}
                    size="xs"
                    className="ring-2 ring-surface"
                  />
                ))}
                {extraCount > 0 ? (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-muted ring-2 ring-surface tabular-nums">
                    +{extraCount}
                  </span>
                ) : null}
              </div>
            ) : (
              <span className="text-xs text-muted tabular-nums">
                {formatCount(memberCount, "member")}
              </span>
            )}
          </div>

          <span className="rounded-full bg-[#EEF6FC] px-2.5 py-0.5 text-xs font-medium text-[#0F243D] tabular-nums">
            {formatCount(openTasks, "open task")}
          </span>
        </div>
      </Card>
    </Link>
  );
}
