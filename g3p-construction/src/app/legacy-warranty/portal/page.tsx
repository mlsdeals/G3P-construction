import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ClaimForm from "@/components/warranty/ClaimForm";
import { CreditMeter, Detail, Notice, PhotoThumbs, StatusBadge, Unavailable, quietButtonClass } from "@/components/warranty/ui";
import { prisma } from "@/lib/prisma";
import {
  LABOR_RATE_DOLLARS,
  creditSummary,
  formatCents,
  formatDate,
  formatTimestamp,
  fromHundredths,
  laborCents,
  param,
  toHundredths,
  tryDb,
  warrantyTerm,
  type SearchParams,
} from "@/lib/warranty";
import { getSessionPropertyId } from "@/lib/warranty-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Property Portal",
  robots: { index: false, follow: false },
};

export default async function PortalPage({ searchParams }: { searchParams: SearchParams }) {
  const propertyId = getSessionPropertyId();
  if (!propertyId) redirect("/legacy-warranty#portal-login");

  const found = await tryDb(() =>
    prisma.warrantyProperty.findUnique({
      where: { id: propertyId },
      include: {
        claims: {
          orderBy: { createdAt: "desc" },
          include: { photos: { select: { id: true, filename: true, mimeType: true } } },
        },
      },
    })
  );
  if (!found.ok) return <Unavailable />;
  const property = found.data;
  if (!property?.active) redirect("/legacy-warranty?error=session#portal-login");

  const term = warrantyTerm(property.closeOfEscrow);
  const credit = creditSummary(property.creditCap, property.claims);

  return (
    <div className="max-w-container mx-auto px-6 lg:px-10 py-12 sm:py-16 space-y-14">
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-700">Legacy Warranty</p>
          <h1 className="mt-3 break-words font-display text-3xl sm:text-4xl text-ink-950">{property.address}</h1>
        </div>
        <form action="/api/legacy-warranty/logout" method="post">
          <button type="submit" className={quietButtonClass}>Log Out</button>
        </form>
      </header>

      <Notice error={param(searchParams, "error")} success={param(searchParams, "success")} />

      <div className="grid lg:grid-cols-2 gap-8">
        <dl className="grid sm:grid-cols-2 content-start gap-7 border border-ink-100 p-7 sm:p-10">
          <Detail label="Property Address">{property.address}</Detail>
          <Detail label="Buyer Name">{property.buyerName}</Detail>
          <Detail label="Close of Escrow Date">{formatDate(property.closeOfEscrow)}</Detail>
          <Detail label="Warranty Expiration Date">{formatDate(term.expires)}</Detail>
          <Detail label="Time Remaining">
            {term.state === "expired"
              ? "Expired"
              : term.state === "upcoming"
                ? "Begins at Close of Escrow"
                : term.daysRemaining === 0
                  ? "Last day"
                  : `${term.daysRemaining} ${term.daysRemaining === 1 ? "day" : "days"} remaining`}
          </Detail>
        </dl>
        <CreditMeter {...credit} />
      </div>

      <section id="submit-claim" className="scroll-mt-28">
        <h2 className="font-display text-2xl sm:text-3xl text-ink-950">Submit a Warranty Claim</h2>
        {term.state === "active" ? (
          <>
            {credit.remaining === 0 && (
              <p className="mt-4 text-sm text-ink-700">
                The full credit balance for this property has been used, so warranty obligations are fulfilled.
              </p>
            )}
            <ClaimForm />
          </>
        ) : (
          <p className="mt-4 border border-ink-200 bg-paper-100 p-6 text-sm leading-relaxed text-ink-700">
            {term.state === "expired"
              ? `The 6-month warranty term ended on ${formatDate(term.expires)}, so new claims can no longer be submitted. Your claim history remains available below.`
              : `The warranty term begins at Close of Escrow on ${formatDate(property.closeOfEscrow)}. Claims can be submitted from that date.`}
          </p>
        )}
      </section>

      <section id="claims" className="scroll-mt-28">
        <h2 className="font-display text-2xl sm:text-3xl text-ink-950">Claim &amp; Credit Ledger</h2>
        {property.claims.length === 0 ? (
          <p className="mt-4 text-sm text-ink-600">No claims have been submitted.</p>
        ) : (
          <ul className="mt-8 space-y-6">
            {property.claims.map((claim) => {
              const hours = toHundredths(claim.laborHours);
              return (
                <li key={claim.id} className="border border-ink-100 p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="min-w-0 break-words font-display text-xl text-ink-950">{claim.title}</h3>
                    <StatusBadge status={claim.status} />
                  </div>
                  <p className="mt-2 text-xs text-ink-600">
                    Submitted {formatTimestamp(claim.createdAt)} · Discovered {formatDate(claim.dateDiscovered)}
                    {[claim.category, claim.location].filter(Boolean).map((part) => ` · ${part}`)}
                  </p>
                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-700">{claim.description}</p>
                  <PhotoThumbs photos={claim.photos} />
                  <dl className="mt-6 grid sm:grid-cols-3 gap-5 border-t border-ink-100 pt-5">
                    <Detail label="Labor">
                      {claim.laborHours
                        ? `${Number(fromHundredths(hours))} hr × $${LABOR_RATE_DOLLARS}/hr = ${formatCents(laborCents(hours))}`
                        : "—"}
                    </Detail>
                    <Detail label="Materials">
                      {claim.materialsCost ? formatCents(toHundredths(claim.materialsCost)) : "—"}
                    </Detail>
                    <Detail label="Total Credit Deducted">
                      <strong>{formatCents(toHundredths(claim.creditDeducted))}</strong>
                    </Detail>
                  </dl>
                  {claim.teamNotes && (
                    <div className="mt-5 bg-paper-100 p-5">
                      <p className="text-xs font-medium tracking-[0.1em] uppercase text-ink-600">Team Notes</p>
                      <p className="mt-2 whitespace-pre-wrap break-words text-sm text-ink-700">{claim.teamNotes}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
