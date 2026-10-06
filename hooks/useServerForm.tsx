"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { FieldError } from "@/components/FieldError";
import { initialFormState } from "@/lib/form";
import type { FormState } from "@/lib/form";

/**
 * The form module (client half): wires a server form action to accessible fields.
 * Owns invalid/described-by attributes, the error markup, and moving focus to the
 * first invalid field after a failed submit.
 */
export function useServerForm(action: (prev: FormState, formData: FormData) => Promise<FormState>) {
  const id = useId();
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  const fieldId = (name: string) => `${id}-${name}`;
  const errorId = (name: string) => `${id}-${name}-err`;

  return {
    state,
    pending,
    formRef,
    formAction,
    /** Spread onto the input; add type, className, etc. yourself. */
    field: (name: string) => ({
      id: fieldId(name),
      name,
      "aria-invalid": Boolean(state.errors[name]),
      "aria-describedby": state.errors[name] ? errorId(name) : undefined,
    }),
    /** The id to put on a field's <label htmlFor>. */
    labelFor: fieldId,
    /** The announced error message under a field, or null. `className` overrides the text colour. */
    error: (name: string, className?: string): ReactNode =>
      state.errors[name] ? (
        <FieldError id={errorId(name)} className={className}>
          {state.errors[name]}
        </FieldError>
      ) : null,
  };
}
