import type { ReactNode } from "react";

/**
 * The announced validation message shown under a field. Stays role="alert": the form
 * moves focus to the first invalid field on submit, so an assertive announcement is intended.
 */
export function FieldError({ id, className = "text-red-700", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className={`mt-1 text-sm ${className}`}>
      {children}
    </p>
  );
}
