"use client";

// 1. external libraries
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Flame,
  FolderKanban,
  Mic,
  UserCheck,
  X,
} from "lucide-react";

// 2. components
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import StatusPill from "@/components/ui/StatusPill";

// 3. hooks
import useCountUp from "@/hooks/useCountUp";

// 6. utils
import {
  formatCount,
  formatDate,
  formatDueText,
  formatFeedTime,
  isTaskOverdue,
} from "@/utils/format";

export function StatCard({ label, value, href, danger = false, icon: Icon = null }) {
  const displayValue = useCountUp(value, { duration: 900, start: true });
  return (
    <Link href={href} className="group block">
      <Card
        hoverable
        className={`relative overflow-hidden transition-colors ${
          danger ? "border-red-200/80 bg-gradient-to-br from-red-50/40 to-white" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {Icon ? (
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                danger ? "bg-red-100 text-danger" : "bg-[#E6F1FA] text-[#1e6fd9]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
          ) : (
            <span
              className={`h-2 w-2 rounded-full ${danger ? "bg-danger" : "bg-[#0284C7]"}`}
              aria-hidden="true"
            />
          )}
          <ArrowUpRight className="h-4 w-4 text-slate-300 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F243D]" />
        </div>
        <p
          className={`font-editorial mt-3 text-[36px] leading-none tabular-nums sm:text-[40px] ${
            danger ? "text-danger" : "text-slate-900"
          }`}
        >
          {displayValue}
        </p>
        <p className="mt-2 text-xs font-medium text-slate-500">{label}</p>
      </Card>
    </Link>
  );
}

export function OnboardingCard({ steps = [], onDismiss }) {
  return (
    <Card className="border-sky-200/80 bg-gradient-to-r from-[#EBF4FC] via-[#F2F9FD] to-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-editorial text-[23px] leading-snug text-slate-900">
            Welcome to Verbexa — 3 steps to get started
          </h2>
          <div className="mt-3 flex flex-wrap gap-4">
            {steps.map((step, idx) => (
              <Link
                key={step.label}
                href={step.href}
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-800 hover:text-sky-700"
              >
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4 text-success" />
                ) : (
                  <Circle className="h-4 w-4 text-muted" />
                )}
                <span className={step.done ? "line-through text-muted" : ""}>
                  {idx + 1}. {step.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss welcome checklist"
          className="rounded-control p-1 text-muted hover:bg-white/70 hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
}

export function NeedsReviewCard({ meetings = [] }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6F1FA] text-[#0F243D]">
            <ClipboardCheck className="h-4 w-4 text-sky-700" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[22px] leading-tight text-slate-900">Needs your review</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
          {formatCount(meetings.length, "meeting")}
        </span>
      </div>
      {meetings.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          No drafts waiting for review right now.
        </p>
      ) : (
        <div className="divide-y divide-line">
          {meetings.slice(0, 5).map((m) => (
            <div
              key={m._id}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {m.project?.key ? (
                    <Badge tone="primary" className="font-mono">
                      {m.project.key}
                    </Badge>
                  ) : null}
                  <p className="truncate text-sm font-medium text-ink">{m.title}</p>
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  Draft ready {formatFeedTime(m.updatedAt || m.createdAt)}
                </p>
              </div>
              <Link href={`/meetings/${m._id}/review`}>
                <Button variant="secondary" size="sm">
                  Review
                </Button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export function MyTasksDueCard({
  tasks = [],
  loading = false,
  fullWidth = false,
  title = "My tasks due soon",
}) {
  return (
    <Card className={`space-y-4 ${fullWidth ? "lg:col-span-2" : ""}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[22px] leading-tight text-slate-900">{title}</h2>
        </div>
        <Link href="/tasks" className="text-xs font-semibold text-sky-700 hover:text-[#0F243D]">
          View all
        </Link>
      </div>
      {loading ? (
        <Skeleton variant="line" count={4} />
      ) : tasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          Nothing assigned to you right now.
        </p>
      ) : (
        <div className="divide-y divide-line">
          {tasks.map((task) => {
            const overdue = isTaskOverdue(task);
            return (
              <Link
                key={task._id}
                href={
                  task.project?._id ? `/projects/${task.project._id}/tasks` : "/tasks"
                }
                className="-mx-2 flex items-center justify-between gap-3 rounded-xl px-2.5 py-3 first:pt-0 last:pb-0 transition-colors hover:bg-[#EEF6FC]/70"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {task.code ? (
                      <span className="shrink-0 whitespace-nowrap rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                        {task.code}
                      </span>
                    ) : null}
                    <p className="truncate text-sm font-medium text-ink">{task.title}</p>
                  </div>
                  <p
                    className={`mt-0.5 flex items-center gap-1 text-xs ${
                      overdue ? "font-medium text-danger" : "text-muted"
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    <span>{formatDueText(task.dueDate, task.status === "done")}</span>
                  </p>
                </div>
                <StatusPill status={task.status} kind="task" size="sm" />
              </Link>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export function RecentMeetingsCard({ meetings = [] }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6F1FA] text-[#0F243D]">
            <Mic className="h-4 w-4 text-sky-700" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[22px] leading-tight text-slate-900">Recent meetings</h2>
        </div>
        <Link href="/projects" className="text-xs font-semibold text-sky-700 hover:text-[#0F243D]">
          All projects
        </Link>
      </div>
      {meetings.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          No meetings recorded yet. Open a project to upload your first meeting.
        </p>
      ) : (
        <div className="divide-y divide-line">
          {meetings.slice(0, 5).map((meeting) => (
            <Link
              key={meeting._id}
              href={`/meetings/${meeting._id}`}
              className="-mx-2 flex flex-wrap items-center justify-between gap-3 rounded-xl px-2.5 py-3 first:pt-0 last:pb-0 transition-colors hover:bg-[#EEF6FC]/70"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {meeting.project?.key ? (
                    <Badge tone="primary" className="font-mono">
                      {meeting.project.key}
                    </Badge>
                  ) : null}
                  <p className="truncate text-sm font-medium text-ink">{meeting.title}</p>
                </div>
                <p className="mt-0.5 text-xs text-muted tabular-nums">
                  {formatDate(meeting.meetingDate || meeting.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {typeof meeting.taskCount === "number" ? (
                  <span className="text-xs text-muted tabular-nums">
                    {formatCount(meeting.taskCount, "task")}
                  </span>
                ) : null}
                <StatusPill status={meeting.status} kind="meeting" size="sm" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}

export function AnalyticsHighlightStrip({ highlights = {}, canViewTeam = false }) {
  const { mostActiveProject, topAssignee, topPerformer } = highlights || {};
  const cards = [
    {
      title: "Most meetings conducted",
      icon: Flame,
      tone: "bg-sky-50 text-[#1e6fd9]",
      href: mostActiveProject ? `/projects/${mostActiveProject.projectId}/meetings` : "/projects",
      primary: mostActiveProject ? mostActiveProject.name : "No meetings yet",
      secondary: mostActiveProject
        ? `${formatCount(mostActiveProject.totalMeetings, "meeting")} · ${mostActiveProject.approvedMeetings} approved`
        : "Create a project meeting to track",
      badge: mostActiveProject?.key || null,
    },
    {
      title: "Most tasks assigned",
      icon: UserCheck,
      tone: "bg-amber-50 text-[#D97706]",
      href: canViewTeam ? "/team" : "/tasks",
      primary: topAssignee ? topAssignee.name : "No tasks assigned",
      secondary: topAssignee
        ? `${formatCount(topAssignee.totalAssigned, "task")} assigned · ${topAssignee.openTasks} open`
        : "Approve a meeting to assign tasks",
      avatar: topAssignee ? { name: topAssignee.name, src: topAssignee.avatarUrl } : null,
    },
    {
      title: "Most tasks completed",
      icon: Award,
      tone: "bg-emerald-50 text-[#059669]",
      href: "/tasks",
      primary: topPerformer ? topPerformer.name : "No completions yet",
      secondary: topPerformer
        ? `${formatCount(topPerformer.completedTasks, "task")} done · ${topPerformer.completionRate}% rate`
        : "Completed tasks will appear here",
      avatar: topPerformer ? { name: topPerformer.name, src: topPerformer.avatarUrl } : null,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.title} href={item.href} className="group block">
            <Card hoverable className="h-full transition-colors">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${item.tone}`}>
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-500">{item.title}</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-300 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F243D]" />
              </div>

              <div className="mt-3 flex items-center gap-2.5">
                {item.avatar ? (
                  <Avatar name={item.avatar.name} src={item.avatar.src} size="sm" />
                ) : null}
                {item.badge ? (
                  <Badge tone="primary" className="shrink-0 font-mono">
                    {item.badge}
                  </Badge>
                ) : null}
                <p className="truncate text-sm font-semibold text-slate-900">{item.primary}</p>
              </div>
              <p className="mt-1 text-xs text-slate-500">{item.secondary}</p>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

export function MeetingsByProjectCard({ projects = [] }) {
  const maxMeetings = Math.max(1, ...projects.map((p) => p.totalMeetings || 0));

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6F1FA] text-[#1e6fd9]">
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[22px] leading-tight text-slate-900">
            Meetings by project
          </h2>
        </div>
        <Link href="/projects" className="text-xs font-semibold text-sky-700 hover:text-[#0F243D]">
          All projects
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">No active projects yet.</p>
      ) : (
        <div className="space-y-3">
          {projects.slice(0, 6).map((p) => {
            const pct = Math.round(((p.totalMeetings || 0) / maxMeetings) * 100);
            return (
              <Link
                key={p.projectId}
                href={`/projects/${p.projectId}/meetings`}
                className="group block rounded-xl border border-slate-100 bg-slate-50/50 p-3 transition-colors hover:border-sky-200 hover:bg-[#EEF6FC]/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <Badge tone="primary" className="shrink-0 font-mono">
                      {p.key}
                    </Badge>
                    <p className="truncate text-sm font-medium text-ink">{p.name}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs text-slate-600 tabular-nums">
                    <span className="font-semibold text-slate-900">
                      {formatCount(p.totalMeetings, "meeting")}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F243D]" />
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-[#1e6fd9] transition-all duration-300"
                    style={{ width: `${p.totalMeetings > 0 ? Math.max(8, pct) : 0}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                  <span>{p.approvedMeetings} approved · {p.draftMeetings} draft</span>
                  <span>{formatCount(p.openTasks, "open task")}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export function EmployeeTaskStatsCard({ employees = [], taskBreakdown = {} }) {
  const total =
    (taskBreakdown.todo || 0) +
    (taskBreakdown.in_progress || 0) +
    (taskBreakdown.blocked || 0) +
    (taskBreakdown.done || 0);

  const segments = [
    { key: "done", label: "Done", count: taskBreakdown.done || 0, color: "bg-emerald-500" },
    { key: "in_progress", label: "In progress", count: taskBreakdown.in_progress || 0, color: "bg-sky-500" },
    { key: "todo", label: "To do", count: taskBreakdown.todo || 0, color: "bg-slate-400" },
    { key: "blocked", label: "Blocked", count: taskBreakdown.blocked || 0, color: "bg-rose-500" },
  ];

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[22px] leading-tight text-slate-900">
            Team task performance
          </h2>
        </div>
        <Link href="/tasks" className="text-xs font-semibold text-sky-700 hover:text-[#0F243D]">
          View board
        </Link>
      </div>

      {total > 0 ? (
        <div className="space-y-2">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
            {segments.map((seg) =>
              seg.count > 0 ? (
                <div
                  key={seg.key}
                  className={`${seg.color} h-full`}
                  style={{ width: `${(seg.count / total) * 100}%` }}
                  title={`${seg.label}: ${seg.count}`}
                />
              ) : null
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-600 tabular-nums">
            {segments.map((seg) => (
              <span key={seg.key} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${seg.color}`} />
                {seg.label}: <strong className="text-slate-900">{seg.count}</strong>
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {employees.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">No assigned tasks yet.</p>
      ) : (
        <div className="divide-y divide-line">
          {employees.slice(0, 6).map((emp) => (
            <Link
              key={emp.userId}
              href="/tasks"
              className="group -mx-2 flex items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-[#EEF6FC]/70"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar name={emp.name} src={emp.avatarUrl} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{emp.name}</p>
                  <p className="text-xs text-muted tabular-nums">
                    {emp.totalAssigned} assigned · {emp.completedTasks} completed
                    {emp.overdueTasks > 0 ? (
                      <span className="ml-1.5 font-medium text-danger">
                        ({emp.overdueTasks} overdue)
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 tabular-nums">
                  {emp.completionRate}%
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F243D]" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}
