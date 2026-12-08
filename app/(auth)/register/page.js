"use client";

// 1. external libraries
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { getMe, registerCompany } from "@/services/authService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. validators
import { registerSchema } from "@/validators/auth.validators";

const FIELD_CLASS =
  "rounded-xl border-slateink/15 bg-white focus:border-brand focus-visible:ring-brand/30";

export default function RegisterPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);

  const [showPassword, setShowPassword] = useState(false);
  const [bannerError, setBannerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      companyName: "",
      adminName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    setBannerError("");
    try {
      await registerCompany({
        companyName: values.companyName,
        adminName: values.adminName,
        email: values.email,
        password: values.password,
      });
      const me = await getMe();
      setSession(me);
      router.replace("/dashboard?welcome=1");
    } catch (error) {
      if (error?.status === 409 || error?.code === "DUPLICATE") {
        setError("email", {
          type: "server",
          message: error.message || "This email is already registered.",
        });
        return;
      }
      if (!applyFieldErrors(error, setError)) {
        setBannerError(messageFor(error));
      }
    }
  };

  return (
    <AuthBrandShell cardWidthClass="max-w-lg">
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-dark">
          Get started
        </p>
        <h2 className="mt-1 font-display text-[32px] leading-[1.14] text-slateink">
          Create your workspace
        </h2>
        <p className="mt-1.5 text-[13px] leading-6 text-slateink/70">
          Set up your company and first administrator account.
        </p>
      </div>

      {bannerError ? (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-danger">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{bannerError}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-3">
          <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">
            1. Your company
          </span>
          <Input
            label="Company name"
            type="text"
            autoComplete="organization"
            placeholder="ABC Technologies"
            required
            className={FIELD_CLASS}
            error={errors.companyName?.message}
            {...register("companyName")}
          />
        </div>

        <div className="space-y-3 border-t border-slateink/10 pt-4">
          <span className="inline-block rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-semibold text-slateink/75">
            2. Your admin account
          </span>
          <Input
            label="Your name"
            type="text"
            autoComplete="name"
            placeholder="Sudeep Kulkarni"
            required
            className={FIELD_CLASS}
            error={errors.adminName?.message}
            {...register("adminName")}
          />

          <Input
            label="Work email"
            type="email"
            autoComplete="email"
            placeholder="sudeep@abctech.in"
            required
            className={FIELD_CLASS}
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a password"
            hint="At least 8 characters, with at least one letter and one number."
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
        </div>

        <p className="text-xs leading-5 text-slateink/65">
          By creating a workspace you agree to inform meeting participants before recording.
        </p>

        <Button
          type="submit"
          variant="brand"
          fullWidth
          loading={isSubmitting}
          loadingText="Creating workspace..."
          className="h-11 rounded-full text-[14px] font-semibold"
        >
          Create workspace
        </Button>
      </form>

      <p className="mt-5 text-center text-[13px] text-slateink/70">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-brand hover:text-brand-dark">
          Sign in
        </Link>
      </p>
    </AuthBrandShell>
  );
}
