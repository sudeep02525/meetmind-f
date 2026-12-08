"use client";

// 1. external libraries
import { useParams } from "next/navigation";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import MeetingForm from "@/components/meetings/MeetingForm";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useProject from "@/hooks/useProject";

// 6. utils
import { messageFor } from "@/utils/errors";

export default function NewMeetingPage() {
  const params = useParams();
  const projectId = params?.projectId;
  const projectQuery = useProject(projectId);

  if (projectQuery.isLoading) {
    return <Skeleton variant="card" count={2} />;
  }

  if (projectQuery.isError) {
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
      <PageHeader
        backHref={`/projects/${projectId}/meetings`}
        backLabel={`Back to ${project?.name || "meetings"}`}
        title="New meeting"
        subtitle="Record audio in the browser or upload a recording to generate evidence-linked minutes."
      />

      <MeetingForm projectId={projectId} />
    </div>
  );
}
