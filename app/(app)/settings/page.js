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

  // ---- MOM structure (header / footer images that print on every MOM PDF) ----
  const [momTemplate, setMomTemplate] = useState({
    headerImageUrl: "",
    footerImageUrl: "",
    showEvidence: true,
    showConsent: true,
  });

  const handleTemplateImageChange = (field) => (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      toast.error("Please select a PNG or JPG image.");
      return;
    }
    if (file.size > 1024 * 1024) {
      toast.error("Image must be 1 MB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setMomTemplate((current) => ({ ...current, [field]: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const templateQuery = useQuery({
    queryKey: queryKeys.momTemplate,
    queryFn: getMomTemplate,
    enabled: isAdmin,
  });

  useEffect(() => {
    const saved = templateQuery.data?.template;
    if (saved) {
      setMomTemplate({
        headerImageUrl: saved.headerImageUrl || "",
        footerImageUrl: saved.footerImageUrl || "",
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
            Header aur footer images har Minutes of Meeting PDF pe chhapte hain. Agar image upload
            nahi karoge to company ke details automatically use honge.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {[
              { field: "headerImageUrl", label: "Header image (PNG / JPG, max 1 MB)" },
              { field: "footerImageUrl", label: "Footer image (PNG / JPG, max 1 MB)" },
            ].map(({ field, label }) => {
              const value = momTemplate[field];
              return (
                <div key={field} className="space-y-2 rounded-control border border-line p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-ink">{label}</span>
                    {value ? (
                      <button
                        type="button"
                        onClick={() =>
                          setMomTemplate((current) => ({ ...current, [field]: "" }))
                        }
                        className="text-xs font-medium text-danger hover:underline"
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                  {value ? (
                    <div className="flex h-16 items-center justify-center overflow-hidden rounded border border-slate-200 bg-slate-50 p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={value}
                        alt={label}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <p className="text-xs text-muted">
                      No image uploaded — company details will be used on the PDF.
                    </p>
                  )}
                  <input
                    type="file"
                    accept="image/png,image/jpeg"
                    onChange={handleTemplateImageChange(field)}
                    className="block w-full text-xs text-slate-600 file:mr-3 file:rounded-control file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-700 hover:file:bg-slate-200"
                  />
                </div>
              );
            })}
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
      </div>
    </div>
  );
}
