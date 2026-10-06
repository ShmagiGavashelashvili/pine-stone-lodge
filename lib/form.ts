import type { z } from "zod";

/**
 * The form module (server half): turn a zod schema and a handler into a form action
 * with a predictable state shape. Kept out of "use server" files because those may
 * only export async functions; app/actions.ts wraps these in thin async exports.
 */

export interface FormState {
  status: "idle" | "success" | "error";
  message: string;
  errors: Record<string, string>;
}

export const initialFormState: FormState = { status: "idle", message: "", errors: {} };

function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}

export function formAction<S extends z.ZodType>(
  schema: S,
  handler: (data: z.infer<S>) => string | Promise<string>,
  options: { invalidMessage?: string } = {},
): (prev: FormState, formData: FormData) => Promise<FormState> {
  return async (_prev, formData) => {
    const parsed = schema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
      return { status: "error", message: options.invalidMessage ?? "", errors: fieldErrors(parsed.error) };
    }
    return { status: "success", message: await handler(parsed.data), errors: {} };
  };
}
