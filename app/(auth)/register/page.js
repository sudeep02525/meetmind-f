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
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

// 4. store
import useAuthStore from "@/store/authStore";

// 5. services
import { getMe, registerCompany } from "@/services/authService";

// 6. utils
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. validators
import { registerSchema } from "@/validators/auth.validators";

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
    <AuthBrandShell cardWidthClass="max-w-md">
      <Card>
        <div className="mb-5">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            Create your workspace
          </h2>
          <p className="mt-1 text-sm text-muted">
            Set up your company and first administrator account.
          </p>
        </div>

        {bannerError ? (
          <div className="mb-4 flex items-start gap-2 rounded-control border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-danger">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{bannerError}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              1. Your company
            </p>
            <Input
              label="Company name"
              type="text"
              autoComplete="organization"
              placeholder="ABC Technologies"
              required
              error={errors.companyName?.message}
              {...register("companyName")}
            />
          </div>

          <div className="space-y-3 border-t border-line pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              2. Your admin account
            </p>
            <Input
              label="Your name"
              type="text"
              autoComplete="name"
              placeholder="Sudeep Kulkarni"
              required
              error={errors.adminName?.message}
              {...register("adminName")}
            />

            <Input
              label="Work email"
              type="email"
              autoComplete="email"
              placeholder="sudeep@abctech.in"
              required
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
              error={errors.password?.message}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-muted hover:text-ink"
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
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />
          </div>

          <p className="text-xs text-muted leading-5">
            By creating a workspace you agree to inform meeting participants before recording.
          </p>

          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            loadingText="Creating workspace..."
          >
            Create workspace
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:text-primary-dark">
            Sign in
          </Link>
        </p>
      </Card>
    </AuthBrandShell>
  );
}
