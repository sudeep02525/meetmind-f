"use client";

// 1. external libraries
import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckSquare, Plus } from "lucide-react";

// 2. components
import NewTaskModal from "./NewTaskModal";
import TaskColumn from "./TaskColumn";
import TaskDrawer from "./TaskDrawer";
import TaskFilters from "./TaskFilters";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useDebounce from "@/hooks/useDebounce";
import usePermission from "@/hooks/usePermission";
import useProjectMembers from "@/hooks/useProjectMembers";
import useTasks from "@/hooks/useTasks";
import { usePatchTaskStatus } from "@/hooks/useUpdateTask";

// 4. store
import useAuthStore from "@/store/authStore";

// 6. utils
import { messageFor } from "@/utils/errors";
import { isTaskOverdue } from "@/utils/format";

// 7. constants
import { TASK_COLUMNS } from "@/constants/task.constants";

export default function TaskBoard({
  mode = "project",
  projectId = "",
  initialOverdue = false,
}) {
  const [search, setSearch] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState("");
  const [overdueOnly, setOverdueOnly] = useState(initialOverdue);
  const [mineSegment, setMineSegment] = useState(initialOverdue ? "overdue" : "all");
  const [activeTask, setActiveTask] = useState(null);
  const [newTaskOpen, setNewTaskOpen] = useState(false);

  const { isAdmin, isProjectManager } = usePermission();
  const memberships = useAuthStore((s) => s.memberships);
  const canSeeManagedTasks =
    isAdmin ||
    isProjectManager ||
    memberships.some((m) => m.role === "manager" || m.role === "admin");

  const debouncedSearch = useDebounce(search.trim(), 300);

  const filters = useMemo(() => {
    if (mode === "mine") {
      return {
        assigneeId: canSeeManagedTasks ? undefined : "me",
        status:
          mineSegment !== "all" && mineSegment !== "overdue"
            ? mineSegment
            : undefined,
        overdue: mineSegment === "overdue" ? "true" : undefined,
        search: debouncedSearch || undefined,
        limit: 100,
      };
    }
    return {
      projectId,
      assigneeId: assigneeId || undefined,
      priority: priority || undefined,
      overdue: overdueOnly ? "true" : undefined,
      search: debouncedSearch || undefined,
      limit: 100,
    };
  }, [mode, canSeeManagedTasks, projectId, assigneeId, priority, overdueOnly, mineSegment, debouncedSearch]);

  const tasksQuery = useTasks(filters, {
    enabled: mode === "mine" || Boolean(projectId),
  });
  const membersQuery = useProjectMembers(projectId, {
    enabled: mode === "project" && Boolean(projectId),
  });
  const statusMutation = usePatchTaskStatus(filters);

  const rawTasks = useMemo(() => tasksQuery.data?.items || [], [tasksQuery.data]);
  const members = membersQuery.data?.items || [];

  const visibleTasks = useMemo(() => {
    return rawTasks.filter((t) => {
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hit =
          t.title?.toLowerCase().includes(q) ||
          t.code?.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (mode === "mine" && mineSegment === "overdue") {
        return isTaskOverdue(t);
      }
      if (mode === "project" && overdueOnly) {
        return isTaskOverdue(t);
      }
      return true;
    });
  }, [rawTasks, search, mode, mineSegment, overdueOnly]);

  const grouped = useMemo(() => {
    const map = { todo: [], in_progress: [], blocked: [], done: [] };
    for (const t of visibleTasks) {
      if (t.status in map) map[t.status].push(t);
      else map.todo.push(t);
    }
    return map;
  }, [visibleTasks]);

  const handleStatusChange = (id, status) => {
    statusMutation.mutate({ id, status });
  };

  return (
    <div className="space-y-5">
      <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <TaskFilters
          mode={mode}
          search={search}
          onSearchChange={setSearch}
          assigneeId={assigneeId}
          onAssigneeChange={setAssigneeId}
          priority={priority}
          onPriorityChange={setPriority}
          overdueOnly={overdueOnly}
          onOverdueChange={setOverdueOnly}
          mineSegment={mineSegment}
          onMineSegmentChange={setMineSegment}
          members={members}
          loading={tasksQuery.isFetching}
        />

        {mode === "project" ? (
          <Button
            icon={Plus}
            size="sm"
            onClick={() => setNewTaskOpen(true)}
            className="shrink-0 self-start sm:self-auto"
          >
            New task
          </Button>
        ) : null}
      </div>

      {tasksQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Skeleton variant="card" count={3} className="md:col-span-3" />
        </div>
      ) : tasksQuery.isError ? (
        <ErrorState
          message={messageFor(tasksQuery.error)}
          onRetry={() => tasksQuery.refetch()}
        />
      ) : rawTasks.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title={
            mode === "mine"
              ? canSeeManagedTasks
                ? "No tasks yet"
                : "Nothing assigned to you right now"
              : "No tasks yet"
          }
          description={
            mode === "mine"
              ? isAdmin
                ? "Tasks created from approved meetings or project boards will appear here."
                : canSeeManagedTasks
                  ? "Tasks from approved meetings or project boards in your projects will appear here."
                  : "Tasks assigned to you from approved meetings will appear here."
              : "Approve a meeting to create tasks from it, or create one manually."
          }
          action={
            mode === "mine" ? (
              <Link href="/projects">
                <Button variant="secondary">Browse projects</Button>
              </Link>
            ) : (
              <Button icon={Plus} onClick={() => setNewTaskOpen(true)}>
                New task
              </Button>
            )
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {TASK_COLUMNS.map((column) => (
            <TaskColumn
              key={column.key}
              column={column}
              tasks={grouped[column.key]}
              showProjectBadge={mode === "mine"}
              onOpenTask={setActiveTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      <TaskDrawer
        task={activeTask}
        onClose={() => setActiveTask(null)}
        onStatusChange={handleStatusChange}
      />

      {mode === "project" ? (
        <NewTaskModal
          open={newTaskOpen}
          onClose={() => setNewTaskOpen(false)}
          projectId={projectId}
          members={members}
        />
      ) : null}
    </div>
  );
}
