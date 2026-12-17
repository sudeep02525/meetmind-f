"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Skeleton from "@/components/ui/Skeleton";
import Textarea from "@/components/ui/Textarea";
import Tooltip from "@/components/ui/Tooltip";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 4. store
import useAuthStore from "@/store/authStore";
import { toast } from "@/store/uiStore";

// 5. services
import {
  getMomTemplate,
  getMyCompany,
  updateMomTemplate,
  updateMyCompany,
} from "@/services/companyService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. constants & validators
import { queryKeys } from "@/constants/queryKeys";
import { companySettingsSchema } from "@/validators/auth.validators";

const TIMEZONE_OPTIONS = [
  { value: "Asia/Kolkata", label: "India Standard Time (Asia/Kolkata)" },
  { value: "UTC", label: "UTC" },
  { value: "America/New_York", label: "US Eastern (America/New_York)" },
  { value: "Europe/London", label: "London (Europe/London)" },
  { value: "Asia/Singapore", label: "Singapore (Asia/Singapore)" },
];

export default function CompanySettingsPage() {
  const queryClient = useQueryClient();
  const setCompany = useAuthStore((s) => s.setCompany);
  const { isAdmin } = usePermission();

  const companyQuery = useQuery({
    queryKey: queryKeys.company,
    queryFn: getMyCompany,
    enabled: isAdmin,
  });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(companySettingsSchema),
    defaultValues: { name: "", timezone: "Asia/Kolkata", logoUrl: "" },
  });

  // ---- MOM structure (header / footer that prints on every MOM PDF) ----
  const [momTemplate, setMomTemplate] = useState({
    headerText: "",
    footerText: "",
    showEvidence: true,
    showConsent: true,
  });

  const templateQuery = useQuery({
    queryKey: queryKeys.momTemplate,
    queryFn: getMomTemplate,
    enabled: isAdmin,
  });

  useEffect(() => {
    const saved = templateQuery.data?.template;
    if (saved) {
      setMomTemplate({
        headerText: saved.headerText || "",
        footerText: saved.footerText || "",
        showEvidence: saved.showEvidence !== false,
        showConsent: saved.showConsent !== false,
      });
    }
  }, [templateQuery.data]);

  const templateMutation = useMutation({
    mutationFn: updateMomTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.momTemplate });
      toast.success("MOM structure saved");
    },
    onError: (error) => toast.error(messageFor(error)),
  });

  const companyData = companyQuery.data?.company || companyQuery.data;

  useEffect(() => {
    if (companyData) {
      reset({
        name: companyData.name || "",
        timezone: companyData.timezone || "Asia/Kolkata",
        logoUrl: companyData.logoUrl || "",
      });
    }
  }, [companyData, reset]);

  const mutation = useMutation({
    mutationFn: updateMyCompany,
    onSuccess: (updated) => {
      const nextCompany = updated?.company || updated;
      if (nextCompany) setCompany(nextCompany);
      queryClient.invalidateQueries({ queryKey: queryKeys.company });
      queryClient.invalidateQueries({ queryKey: queryKeys.me });
      toast.success("Company settings updated");
    },
    onError: (error) => {
      if (!applyFieldErrors(error, setError)) {
        toast.error(messageFor(error));
      }
    },
  });

  if (!isAdmin) {
    return (
      <EmptyState
        title="Admin access required"
        description="Only company admins can view and update company settings."
      />
    );
  }

  if (companyQuery.isLoading) {
    return <Skeleton variant="line" count={6} />;
  }

  if (companyQuery.isError) {
    return (
      <ErrorState
        message={messageFor(companyQuery.error)}
        onRetry={() => companyQuery.refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Company settings"
        subtitle="Manage your company profile and default meeting timezone."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-base font-semibold text-ink">Company profile</h2>
          <form
            onSubmit={handleSubmit((values) => mutation.mutate(values))}
            className="mt-4 space-y-4"
            noValidate
          >
            <Input
              label="Company name"
              required
              error={errors.name?.message}
              {...register("name")}
            />

            <Select
              label="Timezone"
              options={TIMEZONE_OPTIONS}
              hint="Used to resolve relative due dates like 'Wednesday' or 'kal' from meetings."
              error={errors.timezone?.message}
              {...register("timezone")}
            />

            <Input
              label="Logo URL"
              placeholder="https://example.com/logo.png"
              error={errors.logoUrl?.message}
              {...register("logoUrl")}
            />

            <div className="flex justify-end">
              <Button type="submit" loading={mutation.isPending} loadingText="Saving...">
                Save settings
              </Button>
            </div>
          </form>
        </Card>

        <Card className="lg:col-span-3">
          <h2 className="text-base font-semibold text-ink">MOM structure</h2>
          <p className="mt-1 text-xs text-muted">
            Ye header aur footer har Minutes of Meeting ke PDF pe chhapte hain. Evidence aur
            consent line ko yahan se on/off kar sakte ho.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Input
              label="Header text"
              placeholder="ABC Technologies · Internal"
              maxLength={300}
              value={momTemplate.headerText}
              onChange={(event) =>
                setMomTemplate((current) => ({ ...current, headerText: event.target.value }))
              }
            />
            <Input
              label="Footer text"
              placeholder="Prepared by the project team · Confidential"
              maxLength={300}
              value={momTemplate.footerText}
              onChange={(event) =>
                setMomTemplate((current) => ({ ...current, footerText: event.target.value }))
              }
            />
          </div>

          <div className="mt-4 space-y-2">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300"
                checked={momTemplate.showEvidence}
                onChange={(event) =>
                  setMomTemplate((current) => ({ ...current, showEvidence: event.target.checked }))
                }
              />
              <span>Har decision ke saath transcript evidence quote dikhao</span>
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300"
                checked={momTemplate.showConsent}
                onChange={(event) =>
                  setMomTemplate((current) => ({ ...current, showConsent: event.target.checked }))
                }
              />
              <span>PDF pe recording consent line dikhao</span>
            </label>
          </div>

          <div className="mt-4 flex justify-end">
            <Button
              loading={templateMutation.isPending}
              loadingText="Saving..."
              onClick={() => templateMutation.mutate(momTemplate)}
            >
              Save MOM structure
            </Button>
          </div>
        </Card>

        <Card className="space-y-3 border-red-200">
          <h2 className="text-base font-semibold text-danger">Danger zone</h2>
          <p className="text-xs text-muted leading-5">
            Archiving the entire company workspace is disabled in v1.
          </p>
          <Tooltip content="Workspace archiving is out of scope in v1">
            <span>
              <Button variant="danger" disabled>
                Archive workspace
              </Button>
            </span>
          </Tooltip>
        </Card>
      </div>
    </div>
  );
}
