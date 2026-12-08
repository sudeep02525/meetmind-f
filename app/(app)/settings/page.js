"use client";

// 1. external libraries
import { useEffect } from "react";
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
import Tooltip from "@/components/ui/Tooltip";

// 3. hooks
import usePermission from "@/hooks/usePermission";

// 4. store
import useAuthStore from "@/store/authStore";
import { toast } from "@/store/uiStore";

// 5. services
import { getMyCompany, updateMyCompany } from "@/services/companyService";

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
