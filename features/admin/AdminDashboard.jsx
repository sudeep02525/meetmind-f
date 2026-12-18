"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckSquare,
  FolderKanban,
  FolderPlus,
  Plus,
  Settings,
  Users,
} from "lucide-react";

import {
  AnalyticsHighlightStrip,
  EmployeeTaskStatsCard,
  MeetingsByProjectCard,
  MyTasksDueCard,
  NeedsReviewCard,
  OnboardingCard,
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

function AdminDashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuthStore();

  const [createOpen, setCreateOpen] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState(false);

  const companyDashQuery = useQuery({
    queryKey: queryKeys.companyDashboard,
    queryFn: getCompanyDashboard,
    enabled: Boolean(user),
  });

  const projectsQuery = useProjects({ limit: 20 });
  const taskSummaryQuery = useTaskSummary({ enabled: Boolean(user) });
  const allTasksQuery = useTasks({ limit: 5, sort: "dueDate" });

  const projects = projectsQuery.data?.items || [];
  const dash = companyDashQuery.data || {};
  const taskSummary = taskSummaryQuery.data || {};
  const recentTasks = allTasksQuery.data?.items || [];

  const isLoading =
    projectsQuery.isLoading ||
    taskSummaryQuery.isLoading ||
    companyDashQuery.isLoading;

  const hasError = projectsQuery.isError || companyDashQuery.isError;
  const firstName = user?.name?.split(" ")[0] || "there";
  const greetingTitle = `${getGreetingWord()}, ${firstName}`;
  const subtitle = `Company Admin · ${formatGreetingDate()}`;

  const reviewQueue = dash.needsReview || dash.pendingReviewMeetings || [];
  const recentMeetings = dash.recentMeetings || [];
  const employeesCount = dash.counts?.employees ?? dash.employeesCount ?? 0;
  const meetingsCount = dash.counts?.meetings ?? dash.meetingsCount ?? recentMeetings.length;

  const showOnboarding =
    !onboardingDismissed &&
    (searchParams.get("welcome") === "1" || projects.length === 0) &&
    !(projects.length > 0 && employeesCount > 1 && meetingsCount > 0);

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
            "Could not load admin dashboard."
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
          title="Create your first workspace project"
          description="Projects organize your team's meetings, generated MOMs, decisions, and tasks."
          action={
            <Button icon={Plus} onClick={() => setCreateOpen(true)}>
              Create your first project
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
      label: "Total projects",
      value: dash.counts?.projects ?? projects.length,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Employees",
      value: employeesCount,
      href: "/admin/team",
      icon: Users,
    },
    {
      label: "Workspace open tasks",
      value: dash.counts?.openTasks ?? taskSummary.openTasks ?? 0,
      href: "/admin/tasks",
      icon: CheckSquare,
    },
    {
      label: "Overdue tasks",
      value: dash.counts?.overdueTasks ?? taskSummary.overdueTasks ?? 0,
      href: "/admin/tasks?status=overdue",
      danger: (dash.counts?.overdueTasks ?? taskSummary.overdueTasks ?? 0) > 0,
      icon: AlertTriangle,
    },
  ];

  const onboardingSteps = [
    { label: "Create your first project", done: projects.length > 0, href: "/admin/projects" },
    { label: "Invite your team", done: employeesCount > 1, href: "/admin/team" },
    { label: "Configure MOM header & footer", done: false, href: "/admin/settings" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={greetingTitle}
        subtitle={subtitle}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/admin/settings">
              <Button variant="secondary" icon={Settings}>
                MOM settings
              </Button>
            </Link>
            <Button variant="coral" icon={Plus} onClick={() => setCreateOpen(true)}>
              New project
            </Button>
          </div>
        }
      />

      {showOnboarding ? (
        <OnboardingCard steps={onboardingSteps} onDismiss={() => setOnboardingDismissed(true)} />
      ) : null}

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

      <AnalyticsHighlightStrip highlights={dash.highlights || {}} canViewTeam />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MeetingsByProjectCard projects={dash.meetingsByProject || []} />
        <EmployeeTaskStatsCard
          employees={dash.employeeTaskStats || []}
          taskBreakdown={dash.taskBreakdown || {}}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <NeedsReviewCard meetings={reviewQueue} />
        <MyTasksDueCard tasks={recentTasks} loading={allTasksQuery.isLoading} />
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

export default function AdminDashboard() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
