"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Archive } from "lucide-react";

// 2. components
import ProjectTabs from "@/components/projects/ProjectTabs";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Input from "@/components/ui/Input";
import Skeleton from "@/components/ui/Skeleton";
import Textarea from "@/components/ui/Textarea";

// 3. hooks
import usePermission from "@/hooks/usePermission";
import useProject from "@/hooks/useProject";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { deleteProject, updateProject } from "@/services/projectService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. constants & validators
import { queryKeys } from "@/constants/queryKeys";
import { projectSettingsSchema } from "@/validators/project.validators";

export default function ProjectSettingsPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.projectId;
  const queryClient = useQueryClient();
  const [archiveOpen, setArchiveOpen] = useState(false);

  const projectQuery = useProject(projectId);
  const project = projectQuery.data?.project || projectQuery.data;

  const { canManageProject, isAdmin, isProjectManager } = usePermission(
    projectId,
    project?.myRole
  );
  const canDeleteProject = isAdmin || (isProjectManager && canManageProject);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(projectSettingsSchema),
    defaultValues: { name: "", description: "" },
  });

  useEffect(() => {
    if (project) {
      reset({
        name: project.name || "",
        description: project.description || "",
      });
    }
  }, [project, reset]);

  const updateMutation = useMutation({
    mutationFn: (values) => updateProject(projectId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project settings saved");
    },
    onError: (error) => {
      if (!applyFieldErrors(error, setError)) {
        toast.error(messageFor(error));
      }
    },
  });

  const archiveMutation = useMutation({
    mutationFn: () =>
      canDeleteProject ? deleteProject(projectId) : updateProject(projectId, { status: "archived" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      toast.success("Project archived");
      setArchiveOpen(false);
      router.push("/projects");
    },
    onError: (error) => {
      toast.error(error?.message || messageFor(error));
    },
  });

  if (projectQuery.isLoading) {
    return <Skeleton variant="line" count={5} />;
  }

  if (projectQuery.isError) {
    return (
      <ErrorState
        message={messageFor(projectQuery.error)}
        onRetry={() => projectQuery.refetch()}
      />
    );
  }

  if (!canManageProject) {
    return (
      <div className="space-y-6">
        <ProjectTabs project={project} />
        <EmptyState
          title="Manager access required"
          description="Only project managers and company admins can change project settings."
          action={
            <Link href={`/projects/${projectId}`}>
              <Button variant="secondary">Back to overview</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProjectTabs project={project} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-base font-semibold text-ink">General settings</h2>
          <p className="mt-1 text-xs text-muted">
            Update the project name and description. Project key ({project.key}) stays fixed
            for existing task codes.
          </p>

          <form
            onSubmit={handleSubmit((values) => updateMutation.mutate(values))}
            className="mt-5 space-y-4"
            noValidate
          >
            <Input
              label="Project name"
              required
              error={errors.name?.message}
              {...register("name")}
            />

            <Textarea
              label="Description"
              rows={3}
              error={errors.description?.message}
              {...register("description")}
            />

            <div className="flex justify-end">
              <Button
                type="submit"
                loading={updateMutation.isPending}
                loadingText="Saving..."
              >
                Save changes
              </Button>
            </div>
          </form>
        </Card>

        <Card className="space-y-4 border-red-200">
          <div>
            <h2 className="text-base font-semibold text-danger">Archive project</h2>
            <p className="mt-1 text-xs text-muted leading-5">
              Archiving hides this project from active lists. Existing meetings and approved
              minutes remain readable.
            </p>
          </div>
          <Button
            variant="danger"
            icon={Archive}
            disabled={project.status === "archived"}
            onClick={() => setArchiveOpen(true)}
          >
            {project.status === "archived" ? "Already archived" : "Archive project"}
          </Button>
        </Card>
      </div>

      <ConfirmDialog
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        title={`Archive ${project.name}?`}
        description="Existing meetings and transcripts stay readable, but new meetings and tasks cannot be created on an archived project."
        confirmLabel="Archive project"
        tone="danger"
        loading={archiveMutation.isPending}
        onConfirm={() => archiveMutation.mutate()}
      />
    </div>
  );
}
