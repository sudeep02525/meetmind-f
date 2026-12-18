"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  CheckSquare,
  Clock,
  FileText,
  FolderKanban,
  FolderPlus,
  Plus,
} from "lucide-react";

import {
  MeetingsByProjectCard,
  MyTasksDueCard,
  RecentMeetingsCard,
  StatCard,
} from "@/components/dashboard/DashboardSections";
import PageHeader from "@/components/layout/PageHeader";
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

function MemberDashboardContent() {
  const { user } = useAuthStore();

  const companyDashQuery = useQuery({
    queryKey: queryKeys.companyDashboard,
    queryFn: getCompanyDashboard,
    enabled: Boolean(user),
  });

  const projectsQuery = useProjects({ limit: 20 });
  const taskSummaryQuery = useTaskSummary({ enabled: Boolean(user) });
  const myTasksQuery = useTasks({
    assigneeId: "me",
    limit: 5,
    sort: "dueDate",
  });

  const projects = projectsQuery.data?.items || [];
  const dash = companyDashQuery.data || {};
  const taskSummary = taskSummaryQuery.data || {};
  const myTasks = myTasksQuery.data?.items || [];

  const isLoading =
    projectsQuery.isLoading ||
    taskSummaryQuery.isLoading ||
    companyDashQuery.isLoading;

  const hasError = projectsQuery.isError || companyDashQuery.isError;
  const firstName = user?.name?.split(" ")[0] || "there";
  const greetingTitle = `${getGreetingWord()}, ${firstName}`;
  const subtitle = `Member Workspace · ${formatGreetingDate()}`;
  const recentMeetings = dash.recentMeetings || [];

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
            "Could not load member dashboard."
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
          title="You are not on a project yet"
          description="Ask your company admin or project manager to add you to a project so you can view meetings, generate MOMs, and track your tasks."
        />
      </div>
    );
  }

  const statCards = [
    {
      label: "My open tasks",
      value: taskSummary.myOpenTasks ?? taskSummary.openTasks ?? 0,
      href: "/member/tasks",
      icon: CheckSquare,
    },
    {
      label: "Due this week",
      value: taskSummary.dueThisWeek ?? 0,
      href: "/member/tasks",
      icon: Clock,
    },
    {
      label: "My projects",
      value: projects.length,
      href: "/member/projects",
      icon: FolderKanban,
    },
    {
      label: "Generated MOMs",
      value: dash.counts?.meetings ?? taskSummary.meetingsThisMonth ?? recentMeetings.length,
      href: "/member/history",
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={greetingTitle}
        subtitle={subtitle}
        action={
          <Link href={`/projects/${projects[0]._id}/meetings/new`}>
            <Button variant="coral" icon={Plus}>
              New meeting
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            href={card.href}
            icon={card.icon}
          />
        ))}
      </div>

      {/* Member prioritizes their own assigned action items */}
      <MyTasksDueCard tasks={myTasks} loading={myTasksQuery.isLoading} fullWidth />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentMeetingsCard meetings={recentMeetings} />
        <MeetingsByProjectCard projects={dash.meetingsByProject || []} />
      </div>
    </div>
  );
}

export default function MemberDashboard() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <MemberDashboardContent />
    </Suspense>
  );
}
