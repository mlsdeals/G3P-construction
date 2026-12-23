import type { Metadata } from "next";
import Link from "next/link";
import PropertyFields from "@/components/warranty/PropertyFields";
import SubmitButton from "@/components/warranty/SubmitButton";
import {
  Detail,
  Field,
  Notice,
  PhotoThumbs,
  StatusBadge,
  Unavailable,
  buttonClass,
  inputClass,
  labelClass,
  quietButtonClass,
} from "@/components/warranty/ui";
import { prisma } from "@/lib/prisma";
import {
  CLAIM_STATUSES,
  LABOR_RATE_DOLLARS,
  STATUS_LABELS,
  creditSummary,
  formatCents,
  formatDate,
  formatTimestamp,
  isClaimStatus,
  messageFor,
  param,
  toHundredths,
  tryDb,
  warrantyTerm,
  type SearchParams,
} from "@/lib/warranty";
import { adminLoginEnabled, isAdmin, takeCredentials } from "@/lib/warranty-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Legacy Warranty Team Admin",
  robots: { index: false, follow: false },
};

const loadProperties = () =>
  prisma.warrantyProperty.findMany({
    orderBy: { createdAt: "desc" },
    include: { claims: { select: { creditDeducted: true } } },
  });

const loadClaims = (propertyId: string, status: string) =>
  prisma.warrantyClaim.findMany({
    where: {
      ...(propertyId ? { propertyId } : {}),
      ...(isClaimStatus(status) ? { status } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: {
      property: { select: { address: true, buyerName: true } },
      photos: { select: { id: true, filename: true, mimeType: true } },
    },
  });

type AdminProperty = Awaited<ReturnType<typeof loadProperties>>[number];
type AdminClaim = Awaited<ReturnType<typeof loadClaims>>[number];

export default async function AdminPage({ searchParams }: { searchParams: SearchParams }) {
  const error = param(searchParams, "error");
  if (!isAdmin()) return <AdminLogin error={error} />;

  const propertyFilter = param(searchParams, "property");
  const statusFilter = param(searchParams, "status");
  const loaded = await tryDb(() => Promise.all([loadProperties(), loadClaims(propertyFilter, statusFilter)]));
  if (!loaded.ok) return <Unavailable />;
  const [properties, claims] = loaded.data;

  const token = param(searchParams, "credentials");
  const credentials = token ? takeCredentials(token) : null;

  return (
    <div className="max-w-container mx-auto px-6 lg:px-10 py-12 sm:py-16 space-y-14">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <h1 className="font-display text-3xl sm:text-4xl text-ink-950">Legacy Warranty Admin</h1>
        <form action="/api/legacy-warranty/admin/logout" method="post">
          <button type="submit" className={quietButtonClass}>Log Out</button>
        </form>
      </header>

      <Notice error={error} success={param(searchParams, "success")} />

      {credentials && (
        <section className="border-2 border-gold-500 bg-gold-100 p-7 sm:p-10">
          <h2 className="font-display text-2xl text-ink-950">Give these to the buyer now</h2>
          <p className="mt-2 text-sm text-ink-700">
            The password is shown only once. If it is lost, use Reset Password to create a new one.
          </p>
          <dl className="mt-6 grid sm:grid-cols-3 gap-6">
            <Detail label="Property">{credentials.address}</Detail>
            <Detail label="Property Code">
              <span className="select-all font-mono text-xl">{credentials.loginCode}</span>
            </Detail>
            <Detail label="Password">
              <span className="select-all font-mono text-xl">{credentials.password}</span>
            </Detail>
          </dl>
        </section>
      )}
      {token && !credentials && (
        <p className="border border-ink-200 bg-paper-100 px-5 py-4 text-sm text-ink-700">
          That password has already been shown. Use Reset Password on the property if you need a new one.
        </p>
      )}

      <section>
        <h2 className="font-display text-2xl text-ink-950">Create Property</h2>
        <form action="/api/legacy-warranty/admin/properties" method="post" className="mt-6 space-y-6 border border-ink-100 p-6 sm:p-8">
          <PropertyFields idPrefix="new" />
          <SubmitButton pendingLabel="Creating…" className={buttonClass}>Create Property &amp; Login</SubmitButton>
        </form>
      </section>

      <section>
        <h2 className="font-display text-2xl text-ink-950">Properties ({properties.length})</h2>
        <ul className="mt-6 space-y-5">
          {properties.map((property) => (
            <PropertyItem key={property.id} property={property} />
          ))}
        </ul>
        {properties.length === 0 && <p className="mt-4 text-sm text-ink-600">No properties yet.</p>}
      </section>

      <section id="claims" className="scroll-mt-28">
        <h2 className="font-display text-2xl text-ink-950">Claims ({claims.length})</h2>
        <form action="/legacy-warranty/admin#claims" method="get" className="mt-6 flex flex-wrap items-end gap-4">
          <div className="w-full sm:w-72">
            <label htmlFor="property" className={labelClass}>Property</label>
            <select id="property" name="property" defaultValue={propertyFilter} className={inputClass}>
              <option value="">All properties</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>{property.address}</option>
              ))}
            </select>
          </div>
          <div className="w-full sm:w-48">
            <label htmlFor="status" className={labelClass}>Status</label>
            <select id="status" name="status" defaultValue={statusFilter} className={inputClass}>
              <option value="">All statuses</option>
              <StatusOptions />
            </select>
          </div>
          <button type="submit" className={buttonClass}>Filter</button>
        </form>
        <ul className="mt-8 space-y-6">
          {claims.map((claim) => (
            <ClaimItem key={claim.id} claim={claim} propertyFilter={propertyFilter} statusFilter={statusFilter} />
          ))}
        </ul>
        {claims.length === 0 && <p className="mt-4 text-sm text-ink-600">No claims match.</p>}
      </section>
    </div>
  );
}

function AdminLogin({ error }: { error: string }) {
  return (
    <section className="mx-auto max-w-md px-6 py-20">
      <h1 className="font-display text-3xl text-ink-950">Team Admin</h1>
      {adminLoginEnabled() ? (
        <form action="/api/legacy-warranty/admin/login" method="post" className="mt-8 space-y-6">
          <Notice error={error} />
          <Field id="password" label="Admin Password" type="password" required autoComplete="current-password" />
          <button type="submit" className={`${buttonClass} w-full`}>Sign In</button>
        </form>
      ) : (
        <p role="alert" className="mt-6 text-sm leading-relaxed text-ink-700">{messageFor("admin_disabled")}</p>
      )}
      <Link href="/legacy-warranty" className="mt-8 inline-block text-sm text-ink-600 underline hover:text-gold-700">
        Back to Legacy Warranty
      </Link>
    </section>
  );
}

function StatusOptions() {
  return CLAIM_STATUSES.map((status) => (
    <option key={status} value={status}>{STATUS_LABELS[status]}</option>
  ));
}

function PropertyItem({ property }: { property: AdminProperty }) {
  const term = warrantyTerm(property.closeOfEscrow);
  const { cap, used, remaining } = creditSummary(property.creditCap, property.claims);
  const action = `/api/legacy-warranty/admin/properties/${property.id}`;
  return (
    <li className={`border border-ink-100 p-6 sm:p-8 ${property.active ? "" : "bg-paper-100"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 break-words font-display text-xl text-ink-950">{property.address}</h3>
        <span className="text-xs font-medium tracking-[0.1em] uppercase text-ink-600">
          {property.active ? "Active" : "Inactive"}
        </span>
      </div>
      <dl className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-5">
        <Detail label="Buyer">
          {property.buyerName}
          {property.buyerEmail && <span className="block text-ink-600">{property.buyerEmail}</span>}
        </Detail>
        <Detail label="Login Code"><span className="font-mono">{property.loginCode}</span></Detail>
        <Detail label="Close of Escrow">{formatDate(property.closeOfEscrow)}</Detail>
        <Detail label="Expiration">
          {formatDate(term.expires)}
          {term.state === "expired" && <span className="block text-red-800">Expired</span>}
        </Detail>
        <Detail label="Credit Cap">{formatCents(cap)}</Detail>
        <Detail label="Used">{formatCents(used)}</Detail>
        <Detail label="Remaining"><strong>{formatCents(remaining)}</strong></Detail>
      </dl>
      {property.notes && <p className="mt-5 whitespace-pre-wrap break-words text-sm text-ink-600">{property.notes}</p>}

      <div className="mt-6 flex flex-wrap gap-3">
        <IntentButton action={action} intent="reset-password">Reset Password</IntentButton>
        <IntentButton action={action} intent={property.active ? "deactivate" : "reactivate"}>
          {property.active ? "Deactivate" : "Reactivate"}
        </IntentButton>
      </div>
      <details className="mt-5 border-t border-ink-100 pt-5">
        <summary className="cursor-pointer text-sm font-medium text-ink-950 hover:text-gold-700">Edit details</summary>
        <form action={action} method="post" className="mt-5 space-y-6">
          <input type="hidden" name="intent" value="edit" />
          <PropertyFields idPrefix={property.id} values={property} />
          <button type="submit" className={buttonClass}>Save Details</button>
        </form>
      </details>
    </li>
  );
}

function IntentButton({ action, intent, children }: { action: string; intent: string; children: React.ReactNode }) {
  return (
    <form action={action} method="post">
      <input type="hidden" name="intent" value={intent} />
      <button type="submit" className={quietButtonClass}>{children}</button>
    </form>
  );
}

function ClaimItem({
  claim,
  propertyFilter,
  statusFilter,
}: {
  claim: AdminClaim;
  propertyFilter: string;
  statusFilter: string;
}) {
  const id = (name: string) => `${claim.id}-${name}`;
  return (
    <li className="border border-ink-100 p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 break-words font-display text-xl text-ink-950">{claim.title}</h3>
        <StatusBadge status={claim.status} />
      </div>
      <p className="mt-2 text-sm text-ink-700">{claim.property.address} · {claim.property.buyerName}</p>
      <p className="mt-1 text-xs text-ink-600">
        Submitted {formatTimestamp(claim.createdAt)} · Discovered {formatDate(claim.dateDiscovered)}
        {[claim.category, claim.location].filter(Boolean).map((part) => ` · ${part}`)}
      </p>
      <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-700">{claim.description}</p>
      <PhotoThumbs photos={claim.photos} />

      <form action={`/api/legacy-warranty/admin/claims/${claim.id}`} method="post" className="mt-6 space-y-5 border-t border-ink-100 pt-6">
        <input type="hidden" name="filter-property" value={propertyFilter} />
        <input type="hidden" name="filter-status" value={statusFilter} />
        <div className="grid sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor={id("status")} className={labelClass}>Status</label>
            <select id={id("status")} name="status" defaultValue={claim.status} className={inputClass}>
              <StatusOptions />
            </select>
          </div>
          <div>
            <label htmlFor={id("labor")} className={labelClass}>Labor Hours (× ${LABOR_RATE_DOLLARS}/hr)</label>
            <input id={id("labor")} name="laborHours" inputMode="decimal" defaultValue={claim.laborHours?.toString() ?? ""} className={inputClass} />
          </div>
          <div>
            <label htmlFor={id("materials")} className={labelClass}>Materials Cost ($)</label>
            <input id={id("materials")} name="materialsCost" inputMode="decimal" defaultValue={claim.materialsCost?.toFixed(2) ?? ""} className={inputClass} />
          </div>
        </div>
        <div>
          <label htmlFor={id("notes")} className={labelClass}>Team Notes (visible to the buyer)</label>
          <textarea id={id("notes")} name="teamNotes" rows={3} maxLength={4000} defaultValue={claim.teamNotes ?? ""} className={inputClass} />
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <button type="submit" className={buttonClass}>Save Claim</button>
          <p className="text-sm text-ink-700">
            Credit deducted: <strong>{formatCents(toHundredths(claim.creditDeducted))}</strong>
          </p>
        </div>
      </form>
    </li>
  );
}
