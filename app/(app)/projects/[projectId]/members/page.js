"use client";

// 1. external libraries
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserPlus, Users } from "lucide-react";

// 2. components
import AddMemberDialog from "@/components/projects/AddMemberDialog";
import MemberTable from "@/components/projects/MemberTable";
import ProjectTabs from "@/components/projects/ProjectTabs";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import usePermission from "@/hooks/usePermission";
import useProject from "@/hooks/useProject";
import useProjectMembers from "@/hooks/useProjectMembers";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { removeProjectMember, updateProjectMember } from "@/services/projectService";

// 6. utils
import { messageFor } from "@/utils/errors";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function ProjectMembersPage() {
  const params = useParams();
  const projectId = params?.projectId;
  const queryClient = useQueryClient();
  const [addOpen, setAddOpen] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState(null);

  const projectQuery = useProject(projectId);
  const membersQuery = useProjectMembers(projectId);
  const project = projectQuery.data?.project || projectQuery.data;
  const { canManageProject } = usePermission(projectId, project?.myRole);

  const roleMutation = useMutation({
    mutationFn: ({ userId, role }) => updateProjectMember(projectId, userId, { role }),
    onMutate: ({ userId }) => setUpdatingUserId(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projectMembers(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.me });
      toast.success("Project role updated");
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
    onSettled: () => setUpdatingUserId(null),
  });

  const removeMutation = useMutation({
    mutationFn: (userId) => removeProjectMember(projectId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projectMembers(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.me });
      toast.success("Member removed from project");
    },
    onError: (error) => {
      toast.error(error?.message || messageFor(error));
    },
  });

  const handleRemove = async (userId) => {
    try {
      await removeMutation.mutateAsync(userId);
      return true;
    } catch {
      return false;
    }
  };

  if (projectQuery.isLoading) {
    return <Skeleton variant="table-row" count={5} />;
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

  const members = membersQuery.data?.items || [];
  const existingIds = members.map((m) => m.user?._id || m.userId || m._id).filter(Boolean);

  return (
    <div className="space-y-6">
      <ProjectTabs project={project} />

      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-ink">Project members</h2>
          <p className="text-xs text-muted">
            Only members of this project can view meetings or be assigned tasks.
          </p>
        </div>
        {canManageProject ? (
          <Button icon={UserPlus} size="sm" onClick={() => setAddOpen(true)}>
            Add member
          </Button>
        ) : null}
      </div>

      {membersQuery.isLoading ? (
        <Skeleton variant="table-row" count={5} />
      ) : membersQuery.isError ? (
        <ErrorState
          message={messageFor(membersQuery.error)}
          onRetry={() => membersQuery.refetch()}
        />
      ) : members.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No members yet"
          description="Add employees from your company to start collaborating."
          action={
            canManageProject ? (
              <Button icon={UserPlus} size="sm" onClick={() => setAddOpen(true)}>
                Add member
              </Button>
            ) : null
          }
        />
      ) : (
        <MemberTable
          members={members}
          canManage={canManageProject}
          updatingUserId={updatingUserId}
          removing={removeMutation.isPending}
          onRoleChange={(userId, role) => roleMutation.mutate({ userId, role })}
          onRemove={handleRemove}
        />
      )}

      {canManageProject ? (
        <AddMemberDialog
          open={addOpen}
          onClose={() => setAddOpen(false)}
          projectId={projectId}
          existingMemberIds={existingIds}
        />
      ) : null}
    </div>
  );
}
