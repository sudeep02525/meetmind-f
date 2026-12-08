"use client";

// 1. external libraries
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

// 2. components
import AuthBrandShell from "@/components/layout/AuthBrandShell";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

// 4. store
import useAuthStore from "@/store/authStore";

// 5. services
import { getMe, login } from "@/services/authService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. validators
import { loginSchema } from "@/validators/auth.validators";

const FIELD_CLASS =
  "rounded-xl border-slateink/15 bg-white focus:border-brand focus-visible:ring-brand/30";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);

  const [showPassword, setShowPassword] = useState(false);
  const [bannerError, setBannerError] = useState("");

  const expired = searchParams.get("expired") === "1";
  const nextPath = searchParams.get("next");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  const onSubmit = async (values) => {
    setBannerError("");
    try {
      await login({ email: values.email, password: values.password });
      const me = await getMe();
      setSession(me);
      const target = nextPath && nextPath.startsWith("/") ? nextPath : "/dashboard";
      router.replace(target);
    } catch (error) {
      if (error?.status === 401) {
        setBannerError("Email or password is incorrect.");
        return;
      }
      if (!applyFieldErrors(error, setError)) {
        setBannerError(messageFor(error));
      }
    }
  };

  return (
    <AuthBrandShell cardWidthClass="max-w-md">
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-dark">
          Welcome back
        </p>
        <h2 className="mt-1 font-display text-[32px] leading-[1.14] text-slateink">
          Sign in to MeetMind
        </h2>
        <p className="mt-1.5 text-[13px] leading-6 text-slateink/70">
          Access your company workspace and meeting tasks.
        </p>
      </div>

      {expired && !bannerError ? (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-warning">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Your session expired. Please sign in again.</span>
        </div>
      ) : null}

      {bannerError ? (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{bannerError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          required
          className={FIELD_CLASS}
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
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

        <label className="flex cursor-pointer items-center gap-2 text-xs text-slateink/70">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slateink/20 accent-brand focus:ring-brand/40"
            {...register("rememberMe")}
          />
          <span>Remember me on this device</span>
        </label>

        <Button
          type="submit"
          variant="brand"
          fullWidth
          loading={isSubmitting}
          loadingText="Signing in..."
          className="h-11 rounded-full text-[14px] font-semibold"
        >
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-slateink/70">
        New company?{" "}
        <Link href="/register" className="font-semibold text-brand hover:text-brand-dark">
          Create a workspace
        </Link>
      </p>
    </AuthBrandShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-md p-6 text-center text-sm text-slateink/60">
          Loading...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
