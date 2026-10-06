"use client";

import { subscribeNewsletter } from "@/app/actions";
import { useServerForm } from "@/hooks/useServerForm";

export function NewsletterForm() {
  const { state, pending, formRef, formAction, field, labelFor, error } = useServerForm(subscribeNewsletter);

  if (state.status === "success") {
    return (
      <p role="status" className="text-white/90">
        {state.message}
      </p>
    );
  }

  return (
    <form ref={formRef} action={formAction} noValidate>
      <label htmlFor={labelFor("email")} className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-full border border-white/60 bg-white/10 px-5 py-3 text-white placeholder:text-white/70 outline-none focus:border-white focus:ring-2 focus:ring-white"
          {...field("email")}
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-clay px-5 py-3 font-semibold text-white transition hover:bg-clay/90 disabled:opacity-60"
        >
          {pending ? "…" : "Subscribe"}
        </button>
      </div>
      {error("email", "text-red-300")}
    </form>
  );
}
