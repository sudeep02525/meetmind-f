"use client";

// 1. external libraries
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import TaskBoard from "@/components/tasks/TaskBoard";
import Skeleton from "@/components/ui/Skeleton";

function MyTasksContent() {
  const searchParams = useSearchParams();
  const initialOverdue =
    searchParams.get("status") === "overdue" ||
    searchParams.get("overdue") === "true";

  return (
    <div className="space-y-6">
      <PageHeader
        title="My tasks"
        subtitle="Everything assigned to you across all projects."
      />
      <TaskBoard mode="mine" initialOverdue={initialOverdue} />
    </div>
  );
}

export default function MyTasksPage() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <MyTasksContent />
    </Suspense>
  );
}
