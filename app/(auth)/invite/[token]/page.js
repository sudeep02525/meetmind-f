"use client";

// 1. external libraries
import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { AlertCircle, AlertTriangle, Eye, EyeOff } from "lucide-react";

// 2. components
import AuthBrandShell from "@/components/layout/AuthBrandShell";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

// 4. store
import useAuthStore from "@/store/authStore";
import { toast } from "@/store/uiStore";

// 5. services
import { acceptInvite } from "@/services/userService";
import { getMe } from "@/services/authService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. validators
import { acceptInviteSchema } from "@/validators/auth.validators";

const FIELD_CLASS =
  "rounded-xl border-slate-200 bg-white focus:border-[#E85D2F] focus-visible:ring-[#E85D2F]/25";

function InviteFormContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);

  const token = params?.token || "";
  const companyParam = searchParams.get("company") || "";
  const inviterParam = searchParams.get("inviter") || "";
  const nameParam = searchParams.get("name") || "";

  const [showPassword, setShowPassword] = useState(false);
  const [invalidToken, setInvalidToken] = useState(!token);
  const [bannerError, setBannerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(acceptInviteSchema),
    defaultValues: {
      name: nameParam,
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    setBannerError("");
    try {
      await acceptInvite({
        token,
        name: values.name,
        password: values.password,
      });
      const me = await getMe();
      setSession(me);
      const companyTitle = me?.company?.name || companyParam || "MeetMind";
      toast.success(`Welcome to ${companyTitle}`);
      router.replace("/dashboard");
    } catch (error) {
      if (
        error?.status === 404 ||
        error?.status === 410 ||
        error?.code === "NOT_FOUND" ||
        error?.code === "TOKEN_EXPIRED" ||
        error?.code === "INVALID_STATE"
      ) {
        setInvalidToken(true);
        return;
      }
      if (!applyFieldErrors(error, setError)) {
        setBannerError(messageFor(error));
      }
    }
  };

  if (invalidToken) {
    return (
      <AuthBrandShell cardWidthClass="max-w-md">
        <div className="py-4 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-danger">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h2 className="font-editorial text-[28px] leading-[1.15] text-slate-900">
            This invite link is invalid or expired
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Ask your admin for a new invite link to join your workspace.
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/login">
              <Button variant="coral" className="rounded-full px-6">
                Back to sign in
              </Button>
            </Link>
          </div>
        </div>
      </AuthBrandShell>
    );
  }

  return (
    <AuthBrandShell cardWidthClass="max-w-md">
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E85D2F]">
          Team invitation
        </p>
        <h2 className="font-editorial mt-1.5 text-[30px] leading-[1.15] text-slate-900">
          {companyParam ? `Join ${companyParam}` : "Accept your workspace invite"}
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-6 text-slate-600">
          {inviterParam
            ? `${inviterParam} invited you to MeetMind. Set a password to get started.`
            : "Set your name and password to activate your account."}
        </p>
      </div>

      {bannerError ? (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{bannerError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Your name"
          type="text"
          autoComplete="name"
          placeholder="Riya Sharma"
          required
          className={FIELD_CLASS}
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Create a password"
          hint="At least 8 characters, with a letter and a number."
          required
          className={FIELD_CLASS}
          error={errors.password?.message}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-muted hover:text-slateink"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
          {...register("password")}
        />

        <Input
          label="Confirm password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          required
          className={FIELD_CLASS}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button
          type="submit"
          variant="coral"
          fullWidth
          loading={isSubmitting}
          loadingText="Activating account..."
          className="h-11 rounded-full text-[14px] font-semibold"
        >
          Activate account
        </Button>
      </form>
    </AuthBrandShell>
  );
}

export default function InviteAcceptPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-md p-6 text-center text-sm text-slateink/60">
          Loading...
        </div>
      }
    >
      <InviteFormContent />
    </Suspense>
  );
}
