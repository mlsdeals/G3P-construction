import type { Metadata } from "next";
import Link from "next/link";
import ConfirmButton from "@/components/warranty/ConfirmButton";
import PropertyFields from "@/components/warranty/PropertyFields";
import SubmitButton from "@/components/warranty/SubmitButton";
import {
  ActivationBadge,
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
  phoneHref,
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
    <div className="shell space-y-14 py-9 sm:space-y-20 sm:py-16">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="eyebrow">Team Admin</p>
          <h1 className="mt-4 text-[2.1rem] leading-none sm:text-6xl">Legacy Warranty Admin</h1>
        </div>
        <form action="/api/legacy-warranty/admin/logout" method="post">
          <button type="submit" className={quietButtonClass}>Log Out</button>
        </form>
        <nav aria-label="Admin sections" className="grid w-full grid-cols-3 gap-2 sm:flex">
          <a href="#create" className="btn btn-quiet px-2 sm:px-6">Create</a>
          <a href="#properties" className="btn btn-quiet px-2 sm:px-6">Properties</a>
          <a href="#claims" className="btn btn-quiet px-2 sm:px-6">Claims</a>
        </nav>
      </header>

      <Notice error={error} success={param(searchParams, "success")} />

      {credentials && (
        <section className="panel panel-gold p-6 sm:p-10">
          <h2 className="text-[2rem] leading-none sm:text-5xl">Give these to the buyer now</h2>
          <p className="mt-3 leading-relaxed text-silver">
            The password is shown only once. If it is lost, use Reset Password to create a new one.
          </p>
          <dl className="mt-6 grid sm:grid-cols-3 gap-6">
            <Detail label="Property">{credentials.address}</Detail>
            <Detail label="Username">
              <span className="select-all break-all font-mono text-2xl font-bold text-gold-light">{credentials.loginCode}</span>
            </Detail>
            <Detail label="Password">
              <span className="select-all break-all font-mono text-2xl font-bold text-gold-light">{credentials.password}</span>
            </Detail>
          </dl>
        </section>
      )}
      {token && !credentials && (
        <p className="rounded-xl border border-chrome/20 bg-carbon px-5 py-4 leading-relaxed text-silver">
          That password has already been shown. Use Reset Password on the property if you need a new one.
        </p>
      )}

      <section id="create" className="scroll-mt-24">
        <h2 className="text-[2rem] leading-none sm:text-5xl">Create Property</h2>
        <form action="/api/legacy-warranty/admin/properties" method="post" className="panel mt-7 space-y-6 p-5 sm:p-8">
          <PropertyFields idPrefix="new" />
          <SubmitButton pendingLabel="Creating…" className={`${buttonClass} w-full sm:w-auto`}>Create Property</SubmitButton>
        </form>
      </section>

      <section id="properties" className="scroll-mt-24">
        <h2 className="text-[2rem] leading-none sm:text-5xl">Properties ({properties.length})</h2>
        <ul className="mt-7 space-y-4">
          {properties.map((property) => (
            <PropertyItem key={property.id} property={property} />
          ))}
        </ul>
        {properties.length === 0 && <p className="mt-4 text-silver">No properties yet.</p>}
      </section>

      <section id="claims" className="scroll-mt-24">
        <h2 className="text-[2rem] leading-none sm:text-5xl">Claims ({claims.length})</h2>
        <form action="/legacy-warranty/admin#claims" method="get" className="mt-7 flex flex-wrap items-end gap-4">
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
          <button type="submit" className={`${buttonClass} w-full sm:w-auto`}>Filter</button>
        </form>
        <ul className="mt-7 space-y-4">
          {claims.map((claim) => (
            <ClaimItem key={claim.id} claim={claim} propertyFilter={propertyFilter} statusFilter={statusFilter} />
          ))}
        </ul>
        {claims.length === 0 && <p className="mt-4 text-silver">No claims match.</p>}
      </section>
    </div>
  );
}

function AdminLogin({ error }: { error: string }) {
  return (
    <section className="mx-auto max-w-lg px-5 py-12 sm:py-24">
      <div className="panel panel-gold p-5 py-8 sm:p-10">
        <p className="eyebrow">Legacy Warranty</p>
        <h1 className="mt-4 text-5xl leading-none">Team Admin</h1>
        {adminLoginEnabled() ? (
          <form action="/api/legacy-warranty/admin/login" method="post" className="mt-8 space-y-6">
            <Notice error={error} />
            <Field id="password" label="Admin Password" type="password" required autoComplete="current-password" />
            <button type="submit" className={`${buttonClass} w-full`}>Sign In</button>
          </form>
        ) : (
          <p role="alert" className="mt-6 leading-relaxed text-silver">{messageFor("admin_disabled")}</p>
        )}
      </div>
      <Link href="/legacy-warranty" className="tap mt-5 text-muted">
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
  const activated = property.passwordHash !== null;
  return (
    <li className={`panel p-5 sm:p-8 ${property.active ? "" : "border-dashed opacity-75"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 break-words text-2xl leading-tight">{property.address}</h3>
        <div className="flex flex-wrap items-center gap-3">
          <ActivationBadge activated={activated} />
          <span className={`label ${property.active ? "!text-gold-light" : ""}`}>
            {property.active ? "Active" : "Inactive"}
          </span>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
        <Detail label="Buyer" className="col-span-2 sm:col-span-1">
          {property.buyerName}
          {property.activatedAt && (
            <span className="block text-sm text-muted">Activated {formatTimestamp(property.activatedAt)}</span>
          )}
        </Detail>
        <Detail label="Username" className="col-span-2 sm:col-span-1">
          <span className="select-all break-all font-mono">{property.loginCode}</span>
        </Detail>
        <Detail label="Email" className="col-span-2 sm:col-span-1">
          {property.buyerEmail ? (
            <a href={`mailto:${property.buyerEmail}`} className="tap break-all text-gold-light">{property.buyerEmail}</a>
          ) : (
            "—"
          )}
        </Detail>
        <Detail label="Phone" className="col-span-2 sm:col-span-1">
          {property.buyerPhone ? (
            <a href={phoneHref(property.buyerPhone)} className="tap break-all text-gold-light">{property.buyerPhone}</a>
          ) : (
            "—"
          )}
        </Detail>
        <Detail label="Close of Escrow">{formatDate(property.closeOfEscrow)}</Detail>
        <Detail label="Expiration">
          {formatDate(term.expires)}
          {term.state === "expired" && <span className="block text-sm text-danger">Expired</span>}
        </Detail>
        <Detail label="Coverage Cap">{formatCents(cap)}</Detail>
        <Detail label="Used">{formatCents(used)}</Detail>
        <Detail label="Remaining"><strong className="text-gold-light">{formatCents(remaining)}</strong></Detail>
      </dl>
      {property.notes && <p className="mt-5 whitespace-pre-wrap break-words text-muted">{property.notes}</p>}

      <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
        {activated && (
          <>
            <IntentButton action={action} intent="reset-password">Reset Password</IntentButton>
            <IntentButton
              action={action}
              intent="reset-activation"
              confirm={`Reset activation for ${property.address}? The current password stops working, and whoever next enters the username can set a new one. Contact details and claims are kept.`}
            >
              Reset Activation
            </IntentButton>
          </>
        )}
        <IntentButton action={action} intent={property.active ? "deactivate" : "reactivate"}>
          {property.active ? "Deactivate" : "Reactivate"}
        </IntentButton>
      </div>
      <details className="group mt-6 border-t border-chrome/[0.14] pt-2">
        <summary className="tap w-full cursor-pointer justify-between font-medium text-chrome">
          Edit details
          <span aria-hidden="true" className="text-2xl font-normal text-gold transition-transform duration-300 group-open:rotate-45">+</span>
        </summary>
        <form action={action} method="post" className="mt-5 space-y-6">
          <input type="hidden" name="intent" value="edit" />
          <PropertyFields idPrefix={property.id} values={property} />
          <button type="submit" className={`${buttonClass} w-full sm:w-auto`}>Save Details</button>
        </form>
      </details>
    </li>
  );
}

function IntentButton({
  action,
  intent,
  confirm,
  children,
}: {
  action: string;
  intent: string;
  confirm?: string;
  children: React.ReactNode;
}) {
  const className = `${quietButtonClass} w-full px-3 sm:px-5`;
  return (
    <form action={action} method="post">
      <input type="hidden" name="intent" value={intent} />
      {confirm ? (
        <ConfirmButton message={confirm} className={className}>{children}</ConfirmButton>
      ) : (
        <button type="submit" className={className}>{children}</button>
      )}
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
    <li className="panel p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 break-words text-2xl leading-tight">{claim.title}</h3>
        <StatusBadge status={claim.status} />
      </div>
      <p className="mt-3 text-silver">{claim.property.address} · {claim.property.buyerName}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Submitted {formatTimestamp(claim.createdAt)} · Discovered {formatDate(claim.dateDiscovered)}
        {[claim.category, claim.location].filter(Boolean).map((part) => ` · ${part}`)}
      </p>
      <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed text-silver">{claim.description}</p>
      <PhotoThumbs photos={claim.photos} />

      <form action={`/api/legacy-warranty/admin/claims/${claim.id}`} method="post" className="mt-6 space-y-5 border-t border-chrome/[0.14] pt-6">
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
          <button type="submit" className={`${buttonClass} w-full sm:w-auto`}>Save Claim</button>
          <p className="text-silver">
            Applied toward cap: <strong className="text-gold-light">{formatCents(toHundredths(claim.creditDeducted))}</strong>
          </p>
        </div>
      </form>
    </li>
  );
}
