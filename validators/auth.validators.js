// 1. external libraries
import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().trim().email("Enter a valid email").required("Email is required"),
  password: yup.string().required("Password is required"),
  rememberMe: yup.boolean().optional(),
});

export const registerSchema = yup.object({
  companyName: yup
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters")
    .max(80, "Company name must be at most 80 characters")
    .required("Company name is required"),
  adminName: yup
    .string()
    .trim()
    .min(2, "Your name must be at least 2 characters")
    .max(60, "Your name must be at most 60 characters")
    .required("Your name is required"),
  email: yup.string().trim().email("Enter a valid email").required("Work email is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Za-z]/, "Include at least one letter")
    .matches(/[0-9]/, "Include at least one number")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm your password"),
});

export const acceptInviteSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be at most 60 characters")
    .required("Name is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Za-z]/, "Include at least one letter")
    .matches(/[0-9]/, "Include at least one number")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm your password"),
});

export const inviteUserSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be at most 60 characters")
    .required("Name is required"),
  email: yup.string().trim().email("Enter a valid email").required("Email is required"),
  role: yup
    .string()
    .oneOf(["member", "project_manager", "company_admin"])
    .required("Role is required"),
});

export const companySettingsSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters")
    .max(80, "Company name must be at most 80 characters")
    .required("Company name is required"),
  timezone: yup.string().required("Timezone is required"),
  logoUrl: yup
    .string()
    .trim()
    .test("url-or-empty", "Enter a valid URL", (value) => {
      if (!value) return true;
      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }
    }),
});
