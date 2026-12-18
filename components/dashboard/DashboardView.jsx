"use client";

// 1. external libraries
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckSquare,
  Clock,
  FolderKanban,
  FolderPlus,
  Mic,
  Plus,
  Users,
} from "lucide-react";

// 2. components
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

// 3. hooks
import useProjects from "@/hooks/useProjects";
import useTasks, { useTaskSummary } from "@/hooks/useTasks";

// 4. store
import useAuthStore from "@/store/authStore";

// 5. services
import { getCompanyDashboard } from "@/services/companyService";

// 6. utils
import { formatGreetingDate, getGreetingWord } from "@/utils/format";
import { isCompanyAdmin, rolePathForRole } from "@/utils/permissions";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

function DashboardContent({ roleLabel }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, memberships } = useAuthStore();
  const admin = isCompanyAdmin(user);
  const isLeader = admin || user?.role === "project_manager";
  const isManagerSomewhere =
    admin ||
    (isLeader && memberships.length > 0) ||
    memberships.some((m) => m.role === "manager" || m.role === "admin");

  const [createOpen, setCreateOpen] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState(false);

  const companyDashQuery = useQuery({
    queryKey: queryKeys.companyDashboard,
    queryFn: getCompanyDashboard,
    enabled: Boolean(user),
  });

  const projectsQuery = useProjects({ limit: 20 });
  const taskSummaryQuery = useTaskSummary({ enabled: Boolean(user) });
  const myTasksQuery = useTasks({
    assigneeId: isManagerSomewhere ? undefined : "me",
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
  const subtitle = roleLabel
    ? `${roleLabel} · ${formatGreetingDate()}`
    : formatGreetingDate();

  const reviewQueue = dash.needsReview || dash.pendingReviewMeetings || [];
  const recentMeetings = dash.recentMeetings || [];
  const employeesCount = dash.counts?.employees ?? dash.employeesCount ?? 0;
  const meetingsCount = dash.counts?.meetings ?? dash.meetingsCount ?? recentMeetings.length;

  const projectsHref = rolePathForRole(user?.role, "/projects");
  const teamHref = rolePathForRole(user?.role, "/team");
  const tasksHref = rolePathForRole(user?.role, "/tasks");

  const showOnboarding =
    admin &&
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
            "Could not load dashboard."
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
          title={isLeader ? "Create your first project" : "You are not on a project yet"}
          description={
            isLeader
              ? "Projects hold your meetings, decisions and team tasks. Create one to get started."
              : "Ask your company admin to add you to a project so you can view meetings and tasks."
          }
          action={
            isLeader ? (
              <Button icon={Plus} onClick={() => setCreateOpen(true)}>
                Create your first project
              </Button>
            ) : null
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

  const statCards = isLeader
    ? [
        {
          label: "Projects",
          value: dash.counts?.projects ?? projects.length,
          href: projectsHref,
          icon: FolderKanban,
        },
        { label: "Employees", value: employeesCount, href: teamHref, icon: Users },
        {
          label: "Open tasks",
          value: dash.counts?.openTasks ?? taskSummary.openTasks ?? 0,
          href: tasksHref,
          icon: CheckSquare,
        },
        {
          label: "Overdue",
          value: dash.counts?.overdueTasks ?? taskSummary.overdueTasks ?? 0,
          href: `${tasksHref}?status=overdue`,
          danger: (dash.counts?.overdueTasks ?? taskSummary.overdueTasks ?? 0) > 0,
          icon: AlertTriangle,
        },
      ]
    : [
        {
          label: "My open tasks",
          value: taskSummary.myOpenTasks ?? taskSummary.openTasks ?? 0,
          href: tasksHref,
          icon: CheckSquare,
        },
        { label: "Due this week", value: taskSummary.dueThisWeek ?? 0, href: tasksHref, icon: Clock },
        { label: "Projects I'm in", value: projects.length, href: projectsHref, icon: FolderKanban },
        {
          label: "Meetings this month",
          value: dash.counts?.meetings ?? taskSummary.meetingsThisMonth ?? recentMeetings.length,
          href: `/projects/${projects[0]._id}/meetings`,
          icon: Mic,
        },
      ];

  const onboardingSteps = [
    { label: "Create your first project", done: projects.length > 0, href: projectsHref },
    { label: "Invite your team", done: employeesCount > 1, href: teamHref },
    { label: "Upload a meeting", done: meetingsCount > 0, href: `/projects/${projects[0]?._id}/meetings/new` },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={greetingTitle}
        subtitle={subtitle}
        action={
          isLeader ? (
            <Button variant="coral" icon={Plus} onClick={() => setCreateOpen(true)}>
              New project
            </Button>
          ) : (
            <Link href={`/projects/${projects[0]._id}/meetings/new`}>
              <Button variant="coral" icon={Plus}>
                New meeting
              </Button>
            </Link>
          )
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

      <AnalyticsHighlightStrip
        highlights={dash.highlights || {}}
        canViewTeam={isLeader}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MeetingsByProjectCard projects={dash.meetingsByProject || []} />
        <EmployeeTaskStatsCard
          employees={dash.employeeTaskStats || []}
          taskBreakdown={dash.taskBreakdown || {}}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {isManagerSomewhere ? <NeedsReviewCard meetings={reviewQueue} /> : null}
        <MyTasksDueCard
          tasks={myTasks}
          loading={myTasksQuery.isLoading}
          fullWidth={!isManagerSomewhere}
          title={isManagerSomewhere ? "Tasks due soon" : "My tasks due soon"}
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

export default function DashboardView({ roleLabel }) {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <DashboardContent roleLabel={roleLabel} />
    </Suspense>
  );
}
