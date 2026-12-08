// 1. external libraries
import * as yup from "yup";

export const taskSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(160, "Title must be at most 160 characters")
    .required("Task title is required"),
  description: yup
    .string()
    .trim()
    .max(1000, "Description must be at most 1000 characters")
    .default(""),
  assigneeId: yup.string().required("Pick an assignee from this project"),
  dueDate: yup.string().nullable().default(""),
  priority: yup
    .string()
    .oneOf(["low", "medium", "high"])
    .required("Priority is required"),
});
