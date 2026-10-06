import type { ReactNode } from "react";

/** The announced validation message shown under a field. */
export function FieldError({ id, className = "text-red-700", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className={`mt-1 text-sm ${className}`}>
      {children}
    </p>
  );
}
