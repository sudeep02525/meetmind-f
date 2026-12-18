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
import { isCompanyAdmin } from "@/utils/permissions";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, memberships } = useAuthStore();
  const admin = isCompanyAdmin(user);

  const [createOpen, setCreateOpen] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState(false);

  const companyDashQuery = useQuery({
    queryKey: queryKeys.companyDashboard,
    queryFn: getCompanyDashboard,
    enabled: Boolean(user) && admin,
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
    (admin && companyDashQuery.isLoading);

  const hasError = projectsQuery.isError || (admin && companyDashQuery.isError);
  const firstName = user?.name?.split(" ")[0] || "there";
  const greetingTitle = `${getGreetingWord()}, ${firstName}`;
  const isManagerSomewhere =
    admin || memberships.some((m) => m.role === "manager");

  const reviewQueue = dash.needsReview || dash.pendingReviewMeetings || [];
  const recentMeetings = dash.recentMeetings || [];
  const employeesCount = dash.counts?.employees ?? dash.employeesCount ?? 0;
  const meetingsCount = dash.counts?.meetings ?? dash.meetingsCount ?? recentMeetings.length;

  const showOnboarding =
    admin &&
    !onboardingDismissed &&
    (searchParams.get("welcome") === "1" || projects.length === 0) &&
    !(projects.length > 0 && employeesCount > 1 && meetingsCount > 0);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title={greetingTitle} subtitle={formatGreetingDate()} />
        <Skeleton variant="card" count={3} />
        <Skeleton variant="table-row" count={4} />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="space-y-6">
        <PageHeader title={greetingTitle} subtitle={formatGreetingDate()} />
        <ErrorState
          message={
            projectsQuery.error?.message ||
            companyDashQuery.error?.message ||
            "Could not load dashboard."
          }
          onRetry={() => {
            projectsQuery.refetch();
            taskSummaryQuery.refetch();
            if (admin) companyDashQuery.refetch();
          }}
        />
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title={greetingTitle} subtitle={formatGreetingDate()} />
        <EmptyState
          icon={FolderPlus}
          title={admin ? "Create your first project" : "You are not on a project yet"}
          description={
            admin
              ? "Projects hold your meetings, decisions and team tasks. Create one to get started."
              : "Ask your company admin to add you to a project so you can view meetings and tasks."
          }
          action={
            admin ? (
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

  const statCards = admin
    ? [
        {
          label: "Projects",
          value: dash.counts?.projects ?? projects.length,
          href: "/projects",
          icon: FolderKanban,
        },
        { label: "Employees", value: employeesCount, href: "/team", icon: Users },
        {
          label: "Open tasks",
          value: dash.counts?.openTasks ?? taskSummary.openTasks ?? 0,
          href: "/tasks",
          icon: CheckSquare,
        },
        {
          label: "Overdue",
          value: dash.counts?.overdueTasks ?? taskSummary.overdueTasks ?? 0,
          href: "/tasks?status=overdue",
          danger: (dash.counts?.overdueTasks ?? taskSummary.overdueTasks ?? 0) > 0,
          icon: AlertTriangle,
        },
      ]
    : [
        {
          label: "My open tasks",
          value: taskSummary.myOpenTasks ?? taskSummary.openTasks ?? 0,
          href: "/tasks",
          icon: CheckSquare,
        },
        { label: "Due this week", value: taskSummary.dueThisWeek ?? 0, href: "/tasks", icon: Clock },
        { label: "Projects I'm in", value: projects.length, href: "/projects", icon: FolderKanban },
        {
          label: "Meetings this month",
          value: taskSummary.meetingsThisMonth ?? recentMeetings.length,
          href: `/projects/${projects[0]._id}/meetings`,
          icon: Mic,
        },
      ];

  const onboardingSteps = [
    { label: "Create your first project", done: projects.length > 0, href: "/projects" },
    { label: "Invite your team", done: employeesCount > 1, href: "/team" },
    { label: "Upload a meeting", done: meetingsCount > 0, href: `/projects/${projects[0]?._id}/meetings/new` },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={greetingTitle}
        subtitle={formatGreetingDate()}
        action={
          admin ? (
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {isManagerSomewhere ? <NeedsReviewCard meetings={reviewQueue} /> : null}
        <MyTasksDueCard
          tasks={myTasks}
          loading={myTasksQuery.isLoading}
          fullWidth={!isManagerSomewhere}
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

export default function DashboardPage() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <DashboardContent />
    </Suspense>
  );
}
