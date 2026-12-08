"use client";

// 1. external libraries
import Link from "next/link";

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
    <Link href={`/projects/${project._id}`} className="block h-full">
      <Card hoverable className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <Badge tone="primary" className="font-mono tracking-wide">
              {project.key}
            </Badge>
            {project.status === "archived" ? (
              <Badge tone="muted">Archived</Badge>
            ) : project.myRole ? (
              <RoleBadge role={project.myRole} />
            ) : null}
          </div>

          <div>
            <h3
              title={project.name}
              className="text-base font-semibold text-ink line-clamp-1"
            >
              {project.name}
            </h3>
            <p
              title={project.description || ""}
              className="mt-1 text-sm text-muted line-clamp-2 min-h-[2.5rem]"
            >
              {project.description || "No project description added yet."}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-3">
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

          <span className="text-xs font-medium text-muted tabular-nums">
            {formatCount(openTasks, "open task")}
          </span>
        </div>
      </Card>
    </Link>
  );
}
