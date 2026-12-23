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
  // No password means activation was reset, which also ends open sessions.
  if (!property?.active || !property.passwordHash) redirect("/legacy-warranty?error=session#portal-login");

  const term = warrantyTerm(property.closeOfEscrow);
  const credit = creditSummary(property.creditCap, property.claims);

  return (
    <div className="shell space-y-14 py-9 sm:space-y-20 sm:py-16">
      <header className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="eyebrow">Legacy Warranty</p>
          <h1 className="mt-4 break-words text-[2.1rem] leading-none sm:text-6xl">{property.address}</h1>
        </div>
        <form action="/api/legacy-warranty/logout" method="post">
          <button type="submit" className={quietButtonClass}>Log Out</button>
        </form>
      </header>

      <Notice error={param(searchParams, "error")} success={param(searchParams, "success")} />

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        <dl className="panel order-last grid content-start gap-6 p-6 sm:grid-cols-2 sm:gap-8 sm:p-10 lg:order-first">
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
        <h2 className="text-[2rem] leading-none sm:text-5xl">Submit a Warranty Claim</h2>
        {term.state === "active" ? (
          <>
            {credit.remaining === 0 && (
              <p className="mt-4 leading-relaxed text-silver">
                The full $10,000 coverage cap for this property has been reached, so warranty obligations are fulfilled.
              </p>
            )}
            <ClaimForm />
          </>
        ) : (
          <p className="panel mt-6 p-6 leading-relaxed text-silver">
            {term.state === "expired"
              ? `The 6-month warranty term ended on ${formatDate(term.expires)}, so new claims can no longer be submitted. Your claim history remains available below.`
              : `The warranty term begins at Close of Escrow on ${formatDate(property.closeOfEscrow)}. Claims can be submitted from that date.`}
          </p>
        )}
      </section>

      <section id="claims" className="scroll-mt-28">
        <h2 className="text-[2rem] leading-none sm:text-5xl">Claim &amp; Coverage Ledger</h2>
        {property.claims.length === 0 ? (
          <p className="mt-4 text-silver">No claims have been submitted.</p>
        ) : (
          <ul className="mt-7 space-y-4">
            {property.claims.map((claim) => {
              const hours = toHundredths(claim.laborHours);
              return (
                <li key={claim.id} className="panel p-5 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="min-w-0 break-words text-2xl leading-tight">{claim.title}</h3>
                    <StatusBadge status={claim.status} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Submitted {formatTimestamp(claim.createdAt)} · Discovered {formatDate(claim.dateDiscovered)}
                    {[claim.category, claim.location].filter(Boolean).map((part) => ` · ${part}`)}
                  </p>
                  <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed text-silver">{claim.description}</p>
                  <PhotoThumbs photos={claim.photos} />
                  <dl className="mt-6 grid sm:grid-cols-3 gap-5 border-t border-chrome/[0.14] pt-5">
                    <Detail label="Labor">
                      {claim.laborHours
                        ? `${Number(fromHundredths(hours))} hr × $${LABOR_RATE_DOLLARS}/hr = ${formatCents(laborCents(hours))}`
                        : "—"}
                    </Detail>
                    <Detail label="Materials">
                      {claim.materialsCost ? formatCents(toHundredths(claim.materialsCost)) : "—"}
                    </Detail>
                    <Detail label="Applied Toward Cap">
                      <strong className="text-lg text-gold-light">{formatCents(toHundredths(claim.creditDeducted))}</strong>
                    </Detail>
                  </dl>
                  {claim.teamNotes && (
                    <div className="mt-5 rounded-xl border border-gold/30 bg-gold/[0.07] p-5">
                      <p className="label">Team Notes</p>
                      <p className="mt-2 whitespace-pre-wrap break-words leading-relaxed text-ivory">{claim.teamNotes}</p>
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
