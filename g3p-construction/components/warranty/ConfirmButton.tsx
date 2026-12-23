"use client";

import type { ReactNode } from "react";

/** Submit button that asks before sending its form. */
export default function ConfirmButton({ message, className, children }: { message: string; className: string; children: ReactNode }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
