"use client";

// 1. external libraries
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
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
import { setIntentionalLogout } from "@/services/axiosInstance";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. validators
import { loginSchema } from "@/validators/auth.validators";

const FIELD_CLASS =
  "rounded-xl border-slate-200 bg-white focus:border-[#E85D2F] focus-visible:ring-[#E85D2F]/25";
const REMEMBER_EMAIL_KEY = "mm_remember_email";
const REMEMBER_PREF_KEY = "mm_remember_pref";

function LoginSearchSync({ onSync }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    onSync({
      expired: searchParams.get("expired") === "1",
      nextPath: searchParams.get("next") || "",
    });
  }, [searchParams, onSync]);

  return null;
}

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);

  const [showPassword, setShowPassword] = useState(false);
  const [bannerError, setBannerError] = useState("");
  const [expired, setExpired] = useState(false);
  const nextPathRef = useRef("");

  useEffect(() => {
    setIntentionalLogout(false);
    useAuthStore.getState().setSigningOut(false);
  }, []);

  const handleParamSync = useCallback(({ expired: isExpired, nextPath }) => {
    setExpired(isExpired);
    nextPathRef.current = nextPath;
  }, []);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedPref = window.localStorage.getItem(REMEMBER_PREF_KEY);
      const savedEmail = window.localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (savedPref === "false") {
        setValue("rememberMe", false);
      } else if (savedEmail) {
        setValue("email", savedEmail);
        setValue("rememberMe", true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, [setValue]);

  const onSubmit = async (values) => {
    // Keep the current banner while the request runs so repeated submits don't jump the form
    setIntentionalLogout(false);
    try {
      await login({ email: values.email, password: values.password });
      const me = await getMe();
      setBannerError("");
      try {
        if (values.rememberMe) {
          window.localStorage.setItem(REMEMBER_EMAIL_KEY, values.email.trim());
          window.localStorage.setItem(REMEMBER_PREF_KEY, "true");
        } else {
          window.localStorage.removeItem(REMEMBER_EMAIL_KEY);
          window.localStorage.setItem(REMEMBER_PREF_KEY, "false");
        }
      } catch {
        // Ignore storage access restrictions
      }
      setSession(me, { rememberMe: Boolean(values.rememberMe) });
      const target =
        nextPathRef.current && nextPathRef.current.startsWith("/")
          ? nextPathRef.current
          : "/dashboard";
      router.replace(target);
    } catch (error) {
      if (error?.status === 401) {
        setBannerError("Email or password is incorrect.");
        return;
      }
      if (applyFieldErrors(error, setError)) {
        setBannerError("");
      } else {
        setBannerError(messageFor(error));
      }
    }
  };

  return (
    <AuthBrandShell cardWidthClass="max-w-md">
      <Suspense fallback={null}>
        <LoginSearchSync onSync={handleParamSync} />
      </Suspense>

      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f28c28]/25 bg-[#FFF4EB] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E85D2F]">
          Welcome back
        </span>
        <h2 className="font-editorial mt-2.5 text-[30px] leading-[1.12] text-slate-900 sm:text-[34px]">
          Sign in to <span className="text-[#1e6fd9]">Verbexa</span>
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-6 text-slate-600">
          Access your company workspace and meeting tasks.
        </p>
      </div>

      {bannerError ? (
        <div
          className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-danger"
          aria-live="polite"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{bannerError}</span>
        </div>
      ) : expired ? (
        <div
          className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-warning"
          aria-live="polite"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Your session expired. Please sign in again.</span>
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

        <label className="flex cursor-pointer items-center gap-2.5 pt-0.5 text-xs text-slate-600">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 accent-[#E85D2F] focus:ring-[#E85D2F]/30"
            {...register("rememberMe")}
          />
          <span>Remember me on this device</span>
        </label>

        <Button
          type="submit"
          variant="coral"
          fullWidth
          loading={isSubmitting}
          loadingText="Signing in..."
          className="h-11 rounded-full text-[14px] font-semibold"
        >
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-[13px] text-slate-600">
        New company?{" "}
        <Link href="/register" className="font-semibold text-[#E85D2F] hover:text-[#D54E21]">
          Create a workspace
        </Link>
      </p>
    </AuthBrandShell>
  );
}
