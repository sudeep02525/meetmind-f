"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, MessageSquareQuote, Trash2, X } from "lucide-react";

// 2. components
import TaskStatusSelect from "./TaskStatusSelect";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

// 3. hooks
import usePermission from "@/hooks/usePermission";
import useProjectMembers from "@/hooks/useProjectMembers";
import useUpdateTask from "@/hooks/useUpdateTask";

// 6. utils
import { formatDate, formatDateInput, isTaskOverdue } from "@/utils/format";

export default function TaskDrawer({ task, onClose, onStatusChange }) {
  const projectId = task?.project?._id || task?.projectId;
  const { canManageProject, canEditTask, canDeleteTask } = usePermission(projectId);
  const membersQuery = useProjectMembers(projectId, {
    enabled: Boolean(task && projectId && canManageProject),
  });
  const { updateTask, deleteTask } = useUpdateTask();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setAssigneeId(task.assignee?._id || task.assigneeId || "");
      setDueDate(task.dueDate ? formatDateInput(task.dueDate) : "");
      setPriority(task.priority || "medium");
    }
  }, [task]);

  if (!task) return null;

  const editable = canEditTask(task);
  const deletable = canDeleteTask(task);
  const overdue = isTaskOverdue(task);
  const members = membersQuery.data?.items || [];

  const handleSaveDetails = async () => {
    await updateTask.mutateAsync({
      id: task._id,
      payload: {
        title: title.trim(),
        description: description.trim(),
        assigneeId: assigneeId || undefined,
        dueDate: dueDate
          ? new Date(`${dueDate}T18:00:00+05:30`).toISOString()
          : null,
        priority,
      },
    });
  };

  const handleDelete = async () => {
    await deleteTask.mutateAsync(task._id);
    setConfirmDelete(false);
    onClose?.();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-slateink/35 backdrop-blur-[2px]">
        <div className="fixed inset-0" onClick={onClose} />
        <div className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-white/85 bg-white/95 shadow-glass backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-slateink/10 px-5 py-4">
            <div className="flex items-center gap-2">
              {task.code ? (
                <Badge tone="primary" className="font-mono">
                  {task.code}
                </Badge>
              ) : null}
              {task.project?.name ? (
                <span className="text-xs text-muted">{task.project.name}</span>
              ) : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close task drawer"
              className="rounded-full p-1.5 text-muted hover:bg-cream hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {canManageProject ? (
              <Input
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            ) : (
              <h2 className="text-lg font-semibold text-ink">{task.title}</h2>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Status</label>
                <TaskStatusSelect
                  size="md"
                  value={task.status}
                  disabled={!editable}
                  onChange={(nextStatus) => {
                    onStatusChange?.(task._id, nextStatus);
                    onClose?.();
                  }}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Assignee</label>
                {canManageProject && members.length > 0 ? (
                  <select
                    value={assigneeId}
                    onChange={(e) => setAssigneeId(e.target.value)}
                    className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink"
                  >
                    {members.map((m) => {
                      const u = m.user || m;
                      return (
                        <option key={u._id} value={u._id}>
                          {u.name}
                        </option>
                      );
                    })}
                  </select>
                ) : (
                  <div className="flex items-center gap-2 py-1.5">
                    {task.assignee?.name ? (
                      <>
                        <Avatar
                          name={task.assignee.name}
                          src={task.assignee.avatarUrl}
                          size="sm"
                        />
                        <span className="text-sm text-ink">{task.assignee.name}</span>
                      </>
                    ) : (
                      <span className="text-sm text-muted">Unassigned</span>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Due date</label>
                {canManageProject ? (
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink"
                  />
                ) : (
                  <p
                    className={`py-1.5 text-sm tabular-nums ${
                      overdue ? "font-medium text-danger" : "text-ink"
                    }`}
                  >
                    {task.dueDate ? formatDate(task.dueDate) : "No due date"}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted">Priority</label>
                {canManageProject ? (
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm text-ink"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                ) : (
                  <p className="py-1.5 text-sm capitalize text-ink">
                    {task.priority || "medium"}
                  </p>
                )}
              </div>
            </div>

            {canManageProject ? (
              <Textarea
                label="Description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            ) : task.description ? (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted">Description</p>
                <p className="text-sm text-ink leading-6">{task.description}</p>
              </div>
            ) : null}

            {task.meetingId ? (
              <div className="space-y-2.5 rounded-2xl border border-line bg-cream/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                    <MessageSquareQuote className="h-4 w-4 text-evidence" />
                    <span>Discussed in meeting</span>
                  </div>
                  <Link
                    href={`/meetings/${task.meetingId}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-dark"
                  >
                    <span>Open meeting</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>

                {task.evidence?.length > 0 ? (
                  <div className="space-y-2">
                    {task.evidence.map((ev, idx) => (
                      <Link
                        key={`${ev.segId}-${idx}`}
                        href={`/meetings/${task.meetingId}?tab=transcript&seg=${ev.segId}`}
                        className="block rounded-xl border border-evidence/25 bg-[#E8F6F3] px-3 py-2 text-xs text-ink hover:bg-[#D5EFE9]"
                      >
                        &ldquo;{ev.quote}&rdquo;
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted">No transcript link</p>
                )}
              </div>
            ) : null}
          </div>

          {canManageProject || deletable ? (
            <div className="flex items-center justify-between border-t border-slateink/10 bg-cream/60 px-5 py-3">
              {deletable ? (
                <Button
                  variant="danger"
                  size="sm"
                  icon={Trash2}
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete task
                </Button>
              ) : (
                <span />
              )}

              {canManageProject ? (
                <Button
                  size="sm"
                  loading={updateTask.isPending}
                  onClick={handleSaveDetails}
                >
                  Save changes
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={`Delete ${task.code || "this task"}?`}
        description="The task will be permanently removed from the board. Meeting minutes remain intact."
        confirmLabel="Delete task"
        tone="danger"
        loading={deleteTask.isPending}
        onConfirm={handleDelete}
      />
    </>
  );
}
