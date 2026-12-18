"use client";

// 1. external libraries
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import RoleBadge from "@/components/ui/RoleBadge";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 6. utils
import { cn } from "@/utils/cn";

export default function ProjectTabs({ project }) {
  const pathname = usePathname();
  const projectId = project?._id;
  const { canManageProject, canCreateMeeting, myProjectRole } = usePermission(
    projectId,
    project?.myRole
  );

  if (!projectId) return null;

  const tabs = [
    { href: `/projects/${projectId}`, label: "Overview", exact: true },
    { href: `/projects/${projectId}/meetings`, label: "Meetings" },
    { href: `/projects/${projectId}/tasks`, label: "Tasks" },
    { href: `/projects/${projectId}/members`, label: "Members" },
  ];

  if (canManageProject) {
    tabs.push({ href: `/projects/${projectId}/settings`, label: "Settings" });
  }

  return (
    <div className="space-y-4">
      <PageHeader
        backHref="/projects"
        backLabel="All projects"
        title={project.name}
        subtitle={project.description || "Project overview, meetings, decisions and tasks."}
        badge={
          <div className="flex items-center gap-2">
            <Badge tone="primary" className="font-mono">
              {project.key}
            </Badge>
            {myProjectRole ? <RoleBadge role={myProjectRole} /> : null}
            {project.status === "archived" ? <Badge tone="muted">Archived</Badge> : null}
          </div>
        }
        action={
          canCreateMeeting && project.status !== "archived" ? (
            <Link href={`/projects/${projectId}/meetings/new`}>
              <Button icon={Mic}>New meeting</Button>
            </Link>
          ) : null
        }
      />

      <nav className="border-b border-slateink/10 pb-2.5" aria-label="Project sections">
        <div className="flex items-center gap-2 overflow-x-auto sm:gap-2.5">
          {tabs.map((tab) => {
            const active = tab.exact
              ? pathname === tab.href
              : pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-brand text-white shadow-sm"
                    : "bg-white/65 text-slateink/70 hover:bg-white hover:text-slateink"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
