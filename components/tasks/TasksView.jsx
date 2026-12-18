"use client";

// 1. external libraries
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import TaskBoard from "@/components/tasks/TaskBoard";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 4. store
import useAuthStore from "@/store/authStore";

// 7. constants
function MyTasksContent({ title, subtitle }) {
  const searchParams = useSearchParams();
  const { isAdmin, isProjectManager } = usePermission();
  const memberships = useAuthStore((s) => s.memberships);
  const canSeeManagedTasks =
    isAdmin ||
    isProjectManager ||
    memberships.some((m) => m.role === "manager" || m.role === "admin");

  const initialOverdue =
    searchParams.get("status") === "overdue" ||
    searchParams.get("overdue") === "true";

  return (
    <div className="space-y-6">
      <PageHeader
        title={title || (isAdmin ? "Tasks" : canSeeManagedTasks ? "Project tasks" : "My tasks")}
        subtitle={
          subtitle ||
          (isAdmin
            ? "All tasks across the workspace with full details."
            : canSeeManagedTasks
              ? "Tasks across the projects you manage, including team assignments."
              : "Everything assigned to you across your projects.")
        }
      />
      <TaskBoard mode="mine" initialOverdue={initialOverdue} />
    </div>
  );
}

export default function TasksView({ title, subtitle } = {}) {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <MyTasksContent title={title} subtitle={subtitle} />
    </Suspense>
  );
}
