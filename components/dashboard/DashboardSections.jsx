"use client";

// 1. external libraries
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Circle, ClipboardCheck, Clock, Mic, X } from "lucide-react";

// 2. components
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

export function MyTasksDueCard({ tasks = [], loading = false, fullWidth = false }) {
  return (
    <Card className={`space-y-4 ${fullWidth ? "lg:col-span-2" : ""}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-editorial text-[22px] leading-tight text-slate-900">My tasks due soon</h2>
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
