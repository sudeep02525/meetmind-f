"use client";

// 1. external libraries
import { Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";

// 2. components
import ProjectTabs from "@/components/projects/ProjectTabs";
import TaskBoard from "@/components/tasks/TaskBoard";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useProject from "@/hooks/useProject";

// 6. utils
import { messageFor } from "@/utils/errors";

function ProjectTasksContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const projectId = params?.projectId;
  const initialOverdue = searchParams.get("overdue") === "true";

  const projectQuery = useProject(projectId);

  if (projectQuery.isLoading) {
    return <Skeleton variant="card" count={3} />;
  }

  if (projectQuery.isError) {
    if (projectQuery.error?.status === 404) {
      return (
        <EmptyState
          title="This project was deleted or you no longer have access"
          action={
            <Link href="/projects">
              <Button variant="secondary">Back to projects</Button>
            </Link>
          }
        />
      );
    }
    return (
      <ErrorState
        message={messageFor(projectQuery.error)}
        onRetry={() => projectQuery.refetch()}
      />
    );
  }

  const project = projectQuery.data?.project || projectQuery.data;

  return (
    <div className="space-y-6">
      <ProjectTabs project={project} />
      <TaskBoard mode="project" projectId={projectId} initialOverdue={initialOverdue} />
    </div>
  );
}

export default function ProjectTasksPage() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <ProjectTasksContent />
    </Suspense>
  );
}
