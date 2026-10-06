"use server";

import { z } from "zod";

export interface FormState {
  status: "idle" | "success" | "error";
  message: string;
  errors: Record<string, string>;
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Your message should be at least 10 characters."),
});

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Please fix the highlighted fields.", errors: fieldErrors(parsed.error) };
  }
  // Demo: swap in an email provider (e.g. Resend) here for a real client.
  return {
    status: "success",
    message: `Thank you, ${parsed.data.name.split(" ")[0]}. We'll reply within one working day.`,
    errors: {},
  };
}

export async function subscribeNewsletter(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = newsletterSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: "", errors: fieldErrors(parsed.error) };
  }
  return { status: "success", message: "You're on the list. See you in the mountains.", errors: {} };
}
