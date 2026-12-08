"use client";

// 1. external libraries
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

// 2. components
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

// 3. hooks
import usePermission from "@/hooks/usePermission";
import { useCreateTask } from "@/hooks/useUpdateTask";

// 4. store
import useAuthStore from "@/store/authStore";

// 6. utils
import { applyFieldErrors } from "@/utils/errors";

// 7. validators
import { taskSchema } from "@/validators/task.validators";

export default function NewTaskModal({ open, onClose, projectId, members = [] }) {
  const user = useAuthStore((s) => s.user);
  const { canManageProject } = usePermission(projectId);
  const createMutation = useCreateTask();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      assigneeId: user?._id || "",
      dueDate: "",
      priority: "medium",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        title: "",
        description: "",
        assigneeId: user?._id || members[0]?.user?._id || "",
        dueDate: "",
        priority: "medium",
      });
    }
  }, [open, user, members, reset]);

  const onSubmit = async (values) => {
    try {
      await createMutation.mutateAsync({
        projectId,
        title: values.title,
        description: values.description || "",
        assigneeId: canManageProject ? values.assigneeId : user?._id,
        dueDate: values.dueDate
          ? new Date(`${values.dueDate}T18:00:00+05:30`).toISOString()
          : null,
        priority: values.priority,
      });
      onClose?.();
    } catch (error) {
      applyFieldErrors(error, setError);
    }
  };

  const memberOptions = canManageProject
    ? members.map((m) => {
        const u = m.user || m;
        return { value: u._id, label: u.name };
      })
    : [{ value: user?._id || "", label: user?.name || "Me" }];

  return (
    <Modal
      open={open}
      onClose={createMutation.isPending ? undefined : onClose}
      title="New task"
      description="Create a task directly on this project board."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={createMutation.isPending}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="new-task-form"
            loading={createMutation.isPending}
            loadingText="Creating..."
          >
            Create task
          </Button>
        </>
      }
    >
      <form
        id="new-task-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
      >
        <Input
          label="Title"
          placeholder="Deploy staging auth redirect fix"
          required
          error={errors.title?.message}
          {...register("title")}
        />

        <Textarea
          label="Description"
          rows={3}
          placeholder="Optional details or acceptance criteria..."
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select
            label="Assignee"
            disabled={!canManageProject}
            options={memberOptions}
            error={errors.assigneeId?.message}
            {...register("assigneeId")}
          />

          <Input
            label="Due date"
            type="date"
            error={errors.dueDate?.message}
            {...register("dueDate")}
          />

          <Select
            label="Priority"
            options={[
              { value: "low", label: "Low" },
              { value: "medium", label: "Medium" },
              { value: "high", label: "High" },
            ]}
            error={errors.priority?.message}
            {...register("priority")}
          />
        </div>
      </form>
    </Modal>
  );
}
