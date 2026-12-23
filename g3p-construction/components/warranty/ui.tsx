import type { ReactNode } from "react";
import { LABOR_RATE_DOLLARS, STATUS_LABELS, UNAVAILABLE_MESSAGE, formatCents, messageFor, type ClaimStatus } from "@/lib/warranty";
import { siteConfig } from "@/lib/site-config";

// Shared pieces for the Legacy Warranty portal and team admin.

export const labelClass = "block text-xs font-medium tracking-[0.1em] uppercase text-ink-600 mb-2";
export const inputClass =
  "w-full min-w-0 border border-ink-200 bg-paper-50 px-4 py-3 text-sm text-ink-950 focus:border-gold-500 outline-none";
export const buttonClass =
  "inline-flex items-center justify-center px-7 py-3.5 bg-ink-950 text-paper-50 text-[13px] font-medium tracking-[0.14em] uppercase hover:bg-gold-700 transition-colors disabled:opacity-60";
export const quietButtonClass =
  "border border-ink-200 px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase text-ink-700 hover:border-gold-600 hover:text-gold-700 transition-colors";

export function Field({
  id,
  label,
  required = false,
  className = "",
  ...input
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label} {required && <span className="text-gold-700">*</span>}
      </label>
      <input id={id} name={id} required={required} className={inputClass} {...input} />
    </div>
  );
}

/** Shows the message for an ?error= or ?success= code, if there is one. */
export function Notice({ error, success }: { error: string; success?: string }) {
  const message = messageFor(error || success || "");
  if (!message) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={`border px-5 py-4 text-sm ${
        error ? "border-red-700 bg-red-50 text-red-800" : "border-gold-500 bg-gold-100 text-ink-950"
      }`}
    >
      {message}
    </p>
  );
}

export function Unavailable() {
  return (
    <section className="max-w-container mx-auto px-6 lg:px-10 py-24 text-center">
      <h1 className="font-display text-3xl text-ink-950">Legacy Warranty</h1>
      <p role="alert" className="mt-5 text-ink-700">{UNAVAILABLE_MESSAGE}</p>
      <a href={siteConfig.phoneHref} className={`${buttonClass} mt-8`}>Call {siteConfig.phone}</a>
    </section>
  );
}

export function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium tracking-[0.1em] uppercase text-ink-400">{label}</dt>
      <dd className="mt-1 break-words text-sm text-ink-950">{children}</dd>
    </div>
  );
}

export function StatusBadge({ status }: { status: ClaimStatus }) {
  const styles: Record<ClaimStatus, string> = {
    SUBMITTED: "border-ink-200 text-ink-700",
    REVIEWING: "border-gold-500 text-gold-800",
    SCHEDULED: "border-gold-500 bg-gold-100 text-gold-800",
    COMPLETED: "border-ink-950 bg-ink-950 text-paper-50",
    DENIED: "border-red-700 text-red-800",
  };
  return (
    <span className={`shrink-0 border px-2.5 py-1 text-[11px] font-medium tracking-[0.1em] uppercase ${styles[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export function CreditMeter({ cap, used, remaining }: { cap: number; used: number; remaining: number }) {
  const percent = cap > 0 ? Math.min(100, (remaining / cap) * 100) : 0;
  return (
    <section aria-labelledby="credit-balance" className="bg-ink-950 text-paper-50 p-7 sm:p-10">
      <h2 id="credit-balance" className="text-xs font-medium tracking-[0.2em] uppercase text-gold-400">
        Credit Balance
      </h2>
      <p className="mt-4 font-display text-5xl sm:text-6xl">{formatCents(remaining)}</p>
      <p className="mt-2 text-sm text-ink-200">Credits remaining</p>
      <div
        role="progressbar"
        aria-label="Credits remaining"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-valuetext={`${formatCents(remaining)} of ${formatCents(cap)} remaining`}
        className="mt-7 h-3 bg-ink-700"
      >
        <div className="h-full bg-gold-500" style={{ width: `${percent}%` }} />
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div>
          <dt className="text-ink-200">Total credits</dt>
          <dd className="mt-1 text-lg">{formatCents(cap)}</dd>
        </div>
        <div>
          <dt className="text-ink-200">Credits used</dt>
          <dd className="mt-1 text-lg">{formatCents(used)}</dd>
        </div>
      </dl>
      <p className="mt-7 border-t border-ink-700 pt-5 text-sm leading-relaxed text-ink-200">
        Every repair visit deducts ${LABOR_RATE_DOLLARS}/hour labor plus actual materials cost. Unused credits
        expire at the end of the 6-month term and have no cash value.
      </p>
    </section>
  );
}

export function PhotoThumbs({ photos }: { photos: { id: string; filename: string; mimeType: string }[] }) {
  if (photos.length === 0) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-3">
      {photos.map((photo) => {
        const href = `/api/legacy-warranty/photos/${photo.id}`;
        return (
          <li key={photo.id}>
            <a href={href} target="_blank" rel="noopener" className="block h-24 w-24 overflow-hidden border border-ink-200 bg-paper-100 hover:border-gold-600">
              {photo.mimeType === "image/heic" ? (
                // Most browsers cannot display HEIC, so link to the file instead.
                <span className="flex h-full items-center justify-center p-2 text-center text-xs text-ink-600">
                  Open HEIC photo
                </span>
              ) : (
                // Private, session-protected image: it must not go through the public image optimizer.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={href} alt={photo.filename} loading="lazy" className="h-full w-full object-cover" />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
