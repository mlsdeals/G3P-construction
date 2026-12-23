import type { ReactNode } from "react";
import { LABOR_RATE_DOLLARS, STATUS_LABELS, UNAVAILABLE_MESSAGE, formatCents, messageFor, type ClaimStatus } from "@/lib/warranty";
import { siteConfig } from "@/lib/site-config";

// Shared pieces for the Legacy Warranty portal and team admin.

export const labelClass = "label mb-2 block";
export const inputClass = "field";
export const buttonClass = "btn btn-gold min-h-[56px]";
export const quietButtonClass = "btn btn-quiet";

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
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input id={id} name={id} required={required} className={inputClass} {...input} />
    </div>
  );
}

/** Shows the message for an ?error= or ?success= code, if there is one. */
export function Notice({ error, success }: { error: string; success?: string }) {
  const message = messageFor(error || success || "");
  return message && <MessageBox tone={error ? "error" : "success"}>{message}</MessageBox>;
}

export function MessageBox({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl border px-5 py-4 leading-relaxed ${
        tone === "error" ? "border-danger/50 bg-danger/10 text-danger" : "border-gold/50 bg-gold/10 text-gold-light"
      }`}
    >
      {children}
    </p>
  );
}

export function Unavailable() {
  return (
    <section className="shell py-24 text-center sm:py-32">
      <h1 className="text-4xl sm:text-6xl">Legacy Warranty</h1>
      <p role="alert" className="mt-5 text-lg leading-relaxed text-silver">{UNAVAILABLE_MESSAGE}</p>
      <a href={siteConfig.phoneHref} className={`${buttonClass} mt-8`}>Call {siteConfig.phone}</a>
    </section>
  );
}

export function Detail({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className={`min-w-0 ${className}`}>
      <dt className="label">{label}</dt>
      <dd className="mt-1.5 break-words text-base leading-snug text-chrome">{children}</dd>
    </div>
  );
}

export function StatusBadge({ status }: { status: ClaimStatus }) {
  const styles: Record<ClaimStatus, string> = {
    SUBMITTED: "border-chrome/30 text-chrome",
    REVIEWING: "border-gold/60 text-gold-light",
    SCHEDULED: "border-gold bg-gold/15 text-gold-light",
    COMPLETED: "border-gold bg-gold text-obsidian",
    DENIED: "border-danger/60 text-danger",
  };
  return (
    <span className={`shrink-0 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${styles[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

/** Pending until the property has a password. */
export function ActivationBadge({ activated }: { activated: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${
        activated ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300" : "border-gold/40 bg-gold/[0.07] text-gold"
      }`}
    >
      {activated ? "Activated" : "Pending Buyer Setup"}
    </span>
  );
}

export function CreditMeter({ cap, used, remaining }: { cap: number; used: number; remaining: number }) {
  const percent = cap > 0 ? Math.min(100, (remaining / cap) * 100) : 0;
  return (
    <section aria-labelledby="credit-balance" className="panel panel-gold overflow-hidden p-6 sm:p-10">
      <h2 id="credit-balance" className="eyebrow">
        Coverage Cap
      </h2>
      <p className="text-gold-metal mt-5 text-[clamp(2.75rem,13.5vw,5rem)] font-bold leading-none tracking-display">{formatCents(remaining)}</p>
      <p className="mt-3 text-silver">Remaining coverage</p>
      <div
        role="progressbar"
        aria-label="Remaining coverage"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-valuetext={`${formatCents(remaining)} of ${formatCents(cap)} remaining`}
        className="mt-7 h-2.5 overflow-hidden rounded-full bg-chrome/10"
      >
        <div className="h-full rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light" style={{ width: `${percent}%` }} />
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <dt className="label">Total cap</dt>
          <dd className="mt-1.5 font-mono text-lg text-chrome">{formatCents(cap)}</dd>
        </div>
        <div>
          <dt className="label">Coverage used</dt>
          <dd className="mt-1.5 font-mono text-lg text-chrome">{formatCents(used)}</dd>
        </div>
      </dl>
      <p className="mt-7 border-t border-chrome/[0.14] pt-5 text-sm leading-relaxed text-muted">
        Every repair visit deducts ${LABOR_RATE_DOLLARS}/hour labor plus actual materials cost.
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
            <a href={href} target="_blank" rel="noopener" className="block h-24 w-24 overflow-hidden rounded-xl border border-chrome/20 bg-obsidian transition-colors hover:border-gold">
              {photo.mimeType === "image/heic" ? (
                // Most browsers cannot display HEIC, so link to the file instead.
                <span className="flex h-full items-center justify-center p-2 text-center text-xs text-silver">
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
