"use server";

import { z } from "zod";
import { formAction } from "@/lib/form";
import type { FormState } from "@/lib/form";

const contact = formAction(
  z.object({
    name: z.string().trim().min(2, "Please enter your name."),
    email: z.string().trim().email("Please enter a valid email address."),
    message: z.string().trim().min(10, "Your message should be at least 10 characters."),
  }),
  // Demo: swap in an email provider (e.g. Resend) here for a real client.
  ({ name }) => `Thank you, ${name.split(" ")[0]}. We'll reply within one working day.`,
  { invalidMessage: "Please fix the highlighted fields." },
);

const newsletter = formAction(
  z.object({ email: z.string().trim().email("Please enter a valid email address.") }),
  () => "You're on the list. See you in the mountains.",
);

export async function submitContact(prev: FormState, formData: FormData): Promise<FormState> {
  return contact(prev, formData);
}

export async function subscribeNewsletter(prev: FormState, formData: FormData): Promise<FormState> {
  return newsletter(prev, formData);
}
