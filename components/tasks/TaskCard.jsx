"use client";

// 1. external libraries
import Link from "next/link";
import { FileText } from "lucide-react";

// 2. components
import TaskStatusSelect from "./TaskStatusSelect";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 6. utils
import { formatDueText, isTaskOverdue } from "@/utils/format";

// 7. constants
import { TASK_PRIORITY_META } from "@/constants/task.constants";

export default function TaskCard({
  task,
  showProjectBadge = false,
  onOpen,
  onStatusChange,
}) {
  const projectId = task.project?._id || task.projectId;
  const { canEditTask } = usePermission(projectId);
  const editable = canEditTask(task);
  const overdue = isTaskOverdue(task);
  const priorityMeta = TASK_PRIORITY_META[task.priority] || TASK_PRIORITY_META.medium;

  return (
    <Card
      hoverable
      onClick={() => onOpen?.(task)}
      className={`cursor-pointer p-4 space-y-3 ${
        overdue ? "border-l-4 border-l-danger" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {task.code ? (
            <span className="shrink-0 whitespace-nowrap font-mono text-xs font-medium text-muted tabular-nums">
              {task.code}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {task.meetingId ? (
            <Link
              href={`/meetings/${task.meetingId}`}
              onClick={(e) => e.stopPropagation()}
              title="Created from meeting"
              className="rounded-full p-1 text-evidence hover:bg-[#E8F6F3]"
            >
              <FileText className="h-3.5 w-3.5" />
            </Link>
          ) : null}
          <span
            title={`Priority: ${priorityMeta.label}`}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-600"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${priorityMeta.dotClass}`} />
            {priorityMeta.label}
          </span>
        </div>
      </div>

      {showProjectBadge && (task.project?.key || task.project?.name) ? (
        <div className="flex min-w-0">
          <Badge
            tone="primary"
            className="max-w-full whitespace-nowrap text-[11px]"
            title={
              task.project?.key && task.project?.name
                ? `${task.project.key} · ${task.project.name}`
                : task.project?.name || task.project?.key
            }
          >
            {task.project?.key && task.project?.name
              ? `${task.project.key} · ${task.project.name}`
              : task.project?.name || task.project?.key}
          </Badge>
        </div>
      ) : null}

      <h4
        title={task.title}
        className="text-sm font-medium text-ink line-clamp-2 leading-5"
      >
        {task.title}
      </h4>

      {task.description ? (
        <p className="text-xs text-muted line-clamp-2 leading-4">{task.description}</p>
      ) : null}

      <div className="flex items-center justify-between gap-2 pt-1">
        {task.assignee?.name ? (
          <div className="flex items-center gap-1.5 min-w-0">
            <Avatar
              name={task.assignee.name}
              src={task.assignee.avatarUrl}
              size="xs"
            />
            <span className="truncate text-xs text-muted">{task.assignee.name}</span>
          </div>
        ) : (
          <span className="text-xs text-muted">Unassigned</span>
        )}

        <span
          className={`text-xs tabular-nums shrink-0 ${
            overdue ? "font-medium text-danger" : "text-muted"
          }`}
        >
          {formatDueText(task.dueDate, task.status === "done")}
        </span>
      </div>

      {editable ? (
        <div className="border-t border-line pt-2.5 flex items-center justify-between gap-2">
          <span className="text-[11px] text-muted">Move to</span>
          <TaskStatusSelect
            value={task.status}
            onChange={(nextStatus) => onStatusChange?.(task._id, nextStatus)}
            ariaLabel={`Move ${task.code || task.title} status`}
          />
        </div>
      ) : null}
    </Card>
  );
}
