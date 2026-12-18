"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// 2. components
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Textarea from "@/components/ui/Textarea";

// 4. store
import useAuthStore from "@/store/authStore";
import { toast } from "@/store/uiStore";

// 5. services
import { addProjectMember, createProject } from "@/services/projectService";
import { getUsers } from "@/services/userService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";
import { suggestProjectKey } from "@/utils/format";

// 7. constants & validators
import { queryKeys } from "@/constants/queryKeys";
import { projectSchema } from "@/validators/project.validators";

export default function ProjectForm({ open, onClose, onCreated }) {
  const queryClient = useQueryClient();
  const [keyManuallyEdited, setKeyManuallyEdited] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState([]);

  const usersQuery = useQuery({
    queryKey: queryKeys.users({ status: "active", limit: 100 }),
    queryFn: () => getUsers({ status: "active", limit: 100 }),
    enabled: open,
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(projectSchema),
    defaultValues: { name: "", key: "", description: "" },
  });

  const nameValue = watch("name");

  useEffect(() => {
    if (!keyManuallyEdited) {
      setValue("key", suggestProjectKey(nameValue), { shouldValidate: false });
    }
  }, [nameValue, keyManuallyEdited, setValue]);

  useEffect(() => {
    if (!open) {
      reset({ name: "", key: "", description: "" });
      setKeyManuallyEdited(false);
      setSelectedUserIds([]);
    }
  }, [open, reset]);

  const mutation = useMutation({
    mutationFn: async (values) => {
      const created = await createProject(values);
      const project = created?.project || created;
      if (project?._id && selectedUserIds.length > 0) {
        for (const userId of selectedUserIds) {
          try {
            await addProjectMember(project._id, { userId, role: "member" });
          } catch {
            // Skip member if already added by backend (e.g. creator)
          }
        }
      }
      return project;
    },
    onSuccess: (project) => {
      if (project?._id) {
        useAuthStore.getState().addMembership({
          projectId: project._id,
          role: project.myRole || "manager",
        });
      }
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.me });
      queryClient.invalidateQueries({ queryKey: queryKeys.companyDashboard });
      toast.success("Project created");
      onClose?.();
      onCreated?.(project);
    },
    onError: (error) => {
      if (error?.status === 409 || error?.code === "DUPLICATE") {
        setError("key", {
          type: "server",
          message: error.message || "This project key is already in use.",
        });
        return;
      }
      if (!applyFieldErrors(error, setError)) {
        toast.error(messageFor(error));
      }
    },
  });

  const toggleUser = (userId) => {
    setSelectedUserIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const users = usersQuery.data?.items || [];

  return (
    <Modal
      open={open}
      onClose={mutation.isPending ? undefined : onClose}
      title="New project"
      description="Create a project workspace for meetings, decisions and tasks."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={mutation.isPending}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="create-project-form"
            loading={mutation.isPending}
            loadingText="Creating..."
          >
            Create project
          </Button>
        </>
      }
    >
      <form
        id="create-project-form"
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
        className="space-y-4"
        noValidate
      >
        <Input
          label="Project name"
          placeholder="Website Development"
          required
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="Project key"
          placeholder="WEB"
          hint="2–6 uppercase letters/digits used in task codes (e.g. WEB-14)."
          required
          error={errors.key?.message}
          {...register("key", {
            onChange: (e) => {
              setKeyManuallyEdited(true);
              e.target.value = e.target.value.toUpperCase();
            },
          })}
        />

        <Textarea
          label="Description"
          placeholder="Scope, goals, or key deliverables for this project..."
          rows={3}
          error={errors.description?.message}
          {...register("description")}
        />

        {users.length > 0 ? (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-ink">
              Add team members <span className="text-xs font-normal text-muted">(optional)</span>
            </label>
            <div className="max-h-36 overflow-y-auto rounded-control border border-line divide-y divide-line">
              {users.map((u) => {
                const checked = selectedUserIds.includes(u._id);
                return (
                  <label
                    key={u._id}
                    className="flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-ink">{u.name}</span>
                      <span className="ml-2 text-xs text-muted">{u.email}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleUser(u._id)}
                      className="h-4 w-4 rounded border-line text-primary focus:ring-primary/40"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        ) : null}
      </form>
    </Modal>
  );
}
