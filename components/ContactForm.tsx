"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitContact } from "@/app/actions";
import { initialFormState } from "@/lib/forms";

const fieldClass =
  "w-full rounded-lg border bg-white px-4 py-3 text-ink outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/30";

export function ContactForm() {
  const id = useId();
  const [state, action, pending] = useActionState(submitContact, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);

  // After a failed submit, move focus to the first invalid field.
  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-10 text-center">
        <CheckCircle2 size={48} className="text-pine" aria-hidden />
        <h3 className="mt-4 font-serif text-2xl text-pine">Message sent</h3>
        <p className="mt-2 text-ink/75">{state.message}</p>
      </div>
    );
  }

  const field = (name: "name" | "email" | "message") => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": Boolean(state.errors[name]),
    "aria-describedby": state.errors[name] ? `${id}-${name}-err` : undefined,
    className: `${fieldClass} ${state.errors[name] ? "border-red-600" : "border-stone"}`,
  });

  const error = (name: string) =>
    state.errors[name] ? (
      <p id={`${id}-${name}-err`} role="alert" className="mt-1 text-sm text-red-700">
        {state.errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5 rounded-2xl bg-white p-6 md:p-8">
      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-semibold text-pine">
          Name
        </label>
        <input type="text" autoComplete="name" {...field("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-semibold text-pine">
          Email
        </label>
        <input type="email" autoComplete="email" {...field("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-semibold text-pine">
          Message
        </label>
        <textarea rows={5} {...field("message")} />
        {error("message")}
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-pine px-6 py-3.5 font-semibold text-white transition hover:bg-pine-dark disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
