// 1. external libraries
import * as yup from "yup";

export const meetingSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters")
    .required("Meeting title is required"),
  agenda: yup
    .string()
    .trim()
    .max(500, "Agenda must be at most 500 characters")
    .default(""),
  meetingDate: yup.string().required("Meeting date is required"),
  languageHint: yup.string().default(""),
  consentAccepted: yup
    .boolean()
    .oneOf([true], "Please confirm participants were informed about recording")
    .required(),
});
