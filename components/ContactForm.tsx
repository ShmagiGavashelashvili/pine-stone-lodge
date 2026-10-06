"use client";

import { CheckCircle2 } from "lucide-react";
import { fieldBorder, fieldClass } from "@/constants/styles";
import { submitContact } from "@/app/actions";
import { useServerForm } from "@/hooks/useServerForm";

export function ContactForm() {
  const { state, pending, formRef, formAction, field, labelFor, error } = useServerForm(submitContact);

  if (state.status === "success") {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-10 text-center">
        <CheckCircle2 size={48} className="text-pine" aria-hidden />
        <h3 className="mt-4 font-serif text-2xl text-pine">Message sent</h3>
        <p className="mt-2 text-ink/75">{state.message}</p>
      </div>
    );
  }

  const className = (name: string) => `${fieldClass} ${state.errors[name] ? "border-red-600" : fieldBorder}`;

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-5 rounded-2xl bg-white p-6 md:p-8">
      <div>
        <label htmlFor={labelFor("name")} className="mb-1.5 block text-sm font-semibold text-pine">
          Name
        </label>
        <input type="text" autoComplete="name" className={className("name")} {...field("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor={labelFor("email")} className="mb-1.5 block text-sm font-semibold text-pine">
          Email
        </label>
        <input type="email" autoComplete="email" className={className("email")} {...field("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor={labelFor("message")} className="mb-1.5 block text-sm font-semibold text-pine">
          Message
        </label>
        <textarea rows={5} className={className("message")} {...field("message")} />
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
