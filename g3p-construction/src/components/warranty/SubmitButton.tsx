"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Submit button for plain HTML forms that prevents double submission. */
export default function SubmitButton({
  children,
  pendingLabel,
  className,
}: {
  children: ReactNode;
  pendingLabel: string;
  className: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const form = ref.current?.form;
    const start = () => setPending(true);
    // Re-enable if the visitor comes back with the browser's Back button.
    const reset = () => setPending(false);
    form?.addEventListener("submit", start);
    window.addEventListener("pageshow", reset);
    return () => {
      form?.removeEventListener("submit", start);
      window.removeEventListener("pageshow", reset);
    };
  }, []);

  return (
    <button ref={ref} type="submit" disabled={pending} className={className}>
      {pending ? pendingLabel : children}
    </button>
  );
}
