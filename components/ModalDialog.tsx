"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ModalDialogProps {
  open: boolean;
  /** Called on Escape, backdrop click, or after the dialog closes itself. Must set `open` to false. */
  onClose: () => void;
  /** Exactly one of these should be set so the dialog has an accessible name. */
  labelledBy?: string;
  label?: string;
  className?: string;
  children: ReactNode;
}

/**
 * The modal-dialog module: a native <dialog> that keeps itself in sync with `open`,
 * locks page scroll while open, and closes on Escape or a backdrop click.
 * Callers supply only content and styling.
 */
export function ModalDialog({ open, onClose, labelledBy, label, className, children }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className={className}
    >
      {children}
    </dialog>
  );
}
