"use client";

import { useActionState, useId } from "react";
import { subscribeNewsletter } from "@/app/actions";
import { initialFormState } from "@/lib/forms";

export function NewsletterForm() {
  const id = useId();
  const [state, action, pending] = useActionState(subscribeNewsletter, initialFormState);
  const error = state.errors.email;

  if (state.status === "success") {
    return (
      <p role="status" className="text-white/90">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} noValidate>
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
          className="min-w-0 flex-1 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-white placeholder:text-white/70 outline-none focus:border-white"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-clay px-5 py-3 font-semibold text-white transition hover:bg-clay/90 disabled:opacity-60"
        >
          {pending ? "…" : "Subscribe"}
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
