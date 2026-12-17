"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Copy } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { inviteUser } from "@/services/userService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. constants & validators
import { queryKeys } from "@/constants/queryKeys";
import { inviteUserSchema } from "@/validators/auth.validators";

export default function InviteEmployeeModal({ open, onClose }) {
  const queryClient = useQueryClient();
  const { isAdmin } = usePermission();
  const [inviteLink, setInviteLink] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(inviteUserSchema),
    defaultValues: { name: "", email: "", role: "member" },
  });

  useEffect(() => {
    if (open) {
      setInviteLink("");
      setCopied(false);
      reset({ name: "", email: "", role: "member" });
    }
  }, [open, reset]);

  const inviteMutation = useMutation({
    mutationFn: inviteUser,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: queryKeys.companyDashboard });
      const rawLink = data?.inviteLink || data?.link || "";
      const fullLink = rawLink.startsWith("http")
        ? rawLink
        : typeof window !== "undefined" && rawLink
        ? `${window.location.origin}${rawLink.startsWith("/") ? "" : "/"}${rawLink}`
        : rawLink;
      setInviteLink(fullLink);
      toast.success("Invite created");
    },
    onError: (error) => {
      if (!applyFieldErrors(error, setError)) {
        toast.error(messageFor(error));
      }
    },
  });

  const copyLink = async () => {
    if (!inviteLink) return;
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      toast.success("Invite link copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  };

  return (
    <Modal
      open={open}
      onClose={inviteMutation.isPending ? undefined : onClose}
      title="Invite employee"
      description="Create an employee account and share the invite link."
      footer={
        inviteLink ? (
          <Button onClick={onClose}>Done</Button>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose} disabled={inviteMutation.isPending}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="invite-employee-form"
              loading={inviteMutation.isPending}
              loadingText="Creating..."
            >
              Create invite
            </Button>
          </>
        )
      }
    >
      {inviteLink ? (
        <div className="space-y-4">
          <p className="text-xs text-muted">
            Share this with the employee — email is not configured in this build.
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={inviteLink}
              className="w-full rounded-control border border-line bg-slate-50 px-3 py-2 font-mono text-xs text-ink"
            />
            <Button
              variant="secondary"
              size="sm"
              icon={copied ? Check : Copy}
              onClick={copyLink}
            >
              {copied ? "Copied" : "Copy link"}
            </Button>
          </div>
        </div>
      ) : (
        <form
          id="invite-employee-form"
          onSubmit={handleSubmit((values) => inviteMutation.mutate(values))}
          className="space-y-4"
          noValidate
        >
          <Input
            label="Full name"
            placeholder="Riya Sharma"
            required
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            label="Work email"
            type="email"
            placeholder="riya@abctech.in"
            required
            error={errors.email?.message}
            {...register("email")}
          />
          <Select
            label="Company role"
            options={
              isAdmin
                ? [
                    { value: "member", label: "Member" },
                    { value: "project_manager", label: "Project Manager" },
                    { value: "company_admin", label: "Company Admin" },
                  ]
                : [{ value: "member", label: "Member" }]
            }
            error={errors.role?.message}
            {...register("role")}
          />
        </form>
      )}
    </Modal>
  );
}
