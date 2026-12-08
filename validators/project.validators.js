// 1. external libraries
import * as yup from "yup";

export const projectSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Project name must be at least 2 characters")
    .max(80, "Project name must be at most 80 characters")
    .required("Project name is required"),
  key: yup
    .string()
    .trim()
    .uppercase()
    .matches(/^[A-Z0-9]{2,6}$/, "Key must be 2–6 uppercase letters or digits")
    .required("Project key is required"),
  description: yup
    .string()
    .trim()
    .max(500, "Description must be at most 500 characters")
    .default(""),
});

export const projectSettingsSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Project name must be at least 2 characters")
    .max(80, "Project name must be at most 80 characters")
    .required("Project name is required"),
  description: yup
    .string()
    .trim()
    .max(500, "Description must be at most 500 characters")
    .default(""),
});
