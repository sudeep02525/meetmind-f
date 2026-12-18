"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  CheckSquare,
  ClipboardCheck,
  FolderKanban,
  FolderPlus,
  Plus,
  UserPlus,
  Users,
} from "lucide-react";

import {
  AnalyticsHighlightStrip,
  EmployeeTaskStatsCard,
  MeetingsByProjectCard,
  MyTasksDueCard,
  NeedsReviewCard,
  RecentMeetingsCard,
  StatCard,
} from "@/components/dashboard/DashboardSections";
import PageHeader from "@/components/layout/PageHeader";
import ProjectForm from "@/components/projects/ProjectForm";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

import useProjects from "@/hooks/useProjects";
import useTasks, { useTaskSummary } from "@/hooks/useTasks";
import useAuthStore from "@/store/authStore";
import { getCompanyDashboard } from "@/services/companyService";
import { formatGreetingDate, getGreetingWord } from "@/utils/format";
import { queryKeys } from "@/constants/queryKeys";

function ManagerDashboardContent() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [createOpen, setCreateOpen] = useState(false);

  const companyDashQuery = useQuery({
    queryKey: queryKeys.companyDashboard,
    queryFn: getCompanyDashboard,
    enabled: Boolean(user),
  });

  const projectsQuery = useProjects({ limit: 20 });
  const taskSummaryQuery = useTaskSummary({ enabled: Boolean(user) });
  const managedTasksQuery = useTasks({ limit: 5, sort: "dueDate" });

  const projects = projectsQuery.data?.items || [];
  const dash = companyDashQuery.data || {};
  const taskSummary = taskSummaryQuery.data || {};
  const managedTasks = managedTasksQuery.data?.items || [];

  const isLoading =
    projectsQuery.isLoading ||
    taskSummaryQuery.isLoading ||
    companyDashQuery.isLoading;

  const hasError = projectsQuery.isError || companyDashQuery.isError;
  const firstName = user?.name?.split(" ")[0] || "there";
  const greetingTitle = `${getGreetingWord()}, ${firstName}`;
  const subtitle = `Project Manager · ${formatGreetingDate()}`;

  const reviewQueue = dash.needsReview || dash.pendingReviewMeetings || [];
  const recentMeetings = dash.recentMeetings || [];
  const employeesCount = dash.counts?.employees ?? dash.employeesCount ?? 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title={greetingTitle} subtitle={subtitle} />
        <Skeleton variant="card" count={3} />
        <Skeleton variant="table-row" count={4} />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="space-y-6">
        <PageHeader title={greetingTitle} subtitle={subtitle} />
        <ErrorState
          message={
            projectsQuery.error?.message ||
            companyDashQuery.error?.message ||
            "Could not load manager dashboard."
          }
          onRetry={() => {
            projectsQuery.refetch();
            taskSummaryQuery.refetch();
            companyDashQuery.refetch();
          }}
        />
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title={greetingTitle} subtitle={subtitle} />
        <EmptyState
          icon={FolderPlus}
          title="No projects assigned yet"
          description="Create a project or ask your admin to assign you to one so you can review MOMs and assign tasks."
          action={
            <Button icon={Plus} onClick={() => setCreateOpen(true)}>
              Create a project
            </Button>
          }
        />
        <ProjectForm
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          onCreated={(p) => {
            if (p?._id) router.push(`/projects/${p._id}`);
          }}
        />
      </div>
    );
  }

  const statCards = [
    {
      label: "Assigned projects",
      value: dash.counts?.projects ?? projects.length,
      href: "/manager/projects",
      icon: FolderKanban,
    },
    {
      label: "Needs MOM review",
      value: reviewQueue.length,
      href: "/manager/history",
      danger: reviewQueue.length > 0,
      icon: ClipboardCheck,
    },
    {
      label: "Project open tasks",
      value: dash.counts?.openTasks ?? taskSummary.openTasks ?? 0,
      href: "/manager/tasks",
      icon: CheckSquare,
    },
    {
      label: "Team members",
      value: employeesCount,
      href: "/manager/team",
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={greetingTitle}
        subtitle={subtitle}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/manager/team">
              <Button variant="secondary" icon={UserPlus}>
                Invite member
              </Button>
            </Link>
            <Button variant="coral" icon={Plus} onClick={() => setCreateOpen(true)}>
              New project
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            href={card.href}
            danger={card.danger}
            icon={card.icon}
          />
        ))}
      </div>

      {/* PM prioritizes MOM review queue and project task follow-ups */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <NeedsReviewCard meetings={reviewQueue} />
        <MyTasksDueCard tasks={managedTasks} loading={managedTasksQuery.isLoading} />
      </div>

      <AnalyticsHighlightStrip highlights={dash.highlights || {}} canViewTeam />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MeetingsByProjectCard projects={dash.meetingsByProject || []} />
        <EmployeeTaskStatsCard
          employees={dash.employeeTaskStats || []}
          taskBreakdown={dash.taskBreakdown || {}}
        />
      </div>

      <RecentMeetingsCard meetings={recentMeetings} />

      <ProjectForm
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(p) => {
          if (p?._id) router.push(`/projects/${p._id}`);
        }}
      />
    </div>
  );
}

export default function ManagerDashboard() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <ManagerDashboardContent />
    </Suspense>
  );
}
