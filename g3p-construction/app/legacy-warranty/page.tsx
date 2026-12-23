import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { Field, Notice, buttonClass } from "@/components/warranty/ui";
import { siteConfig } from "@/lib/site-config";
import { param, type SearchParams } from "@/lib/warranty";

export const metadata: Metadata = {
  title: "Legacy Warranty",
  description:
    "Legacy Warranty, powered by GGRE Team Investments: a 6-month Limited Seller Workmanship Warranty with a $10,000 credit.",
  alternates: { canonical: "/legacy-warranty" },
};

// Wording follows the GGRETI Legacy Warranty template. Do not add terms here
// that are not in that document.
const HOW_IT_WORKS = [
  { title: "6-month term", body: "Coverage runs 6 months from Close of Escrow and applies solely to the original Buyer(s)." },
  { title: "$10,000 credit", body: "One total cap for labor and materials, across all warranty claims combined." },
  { title: "$50/hour + materials", body: "Every service visit or repair deducts labor and actual materials cost. Example: 4 hours of labor + $200 in materials = $400." },
  { title: "Achosa first", body: "Seller provides a 2-year Achosa home warranty. Seek coverage there, and under any applicable third-party warranties, first." },
  { title: "7-day written notice", body: "Send written notice of a claim within 7 calendar days of discovering the issue." },
  { title: "Unused credits expire", body: "Any balance left at the end of the 6-month term expires and has no cash value." },
];

const EXCLUSIONS = [
  "Normal wear and tear",
  "Misuse, abuse, neglect, accidents, unauthorized alterations, or improper maintenance",
  "Fire, flood, lightning, windstorm, earthquake, power surges, or acts of God",
  "Pool water chemistry, staining, scaling, algae, discoloration, or maintenance",
  "Unauthorized third-party repairs",
  "Cosmetic preferences or aesthetic opinions",
];

const CLAIM_STEPS = [
  { title: "Check other warranties first", body: "Manufacturer warranties are primary. Seek coverage through Achosa and any applicable third-party warranties before submitting a Legacy Warranty claim." },
  { title: "Send written notice within 7 days", body: "Include the nature of the issue, the date discovered, photos when reasonably available, and supporting details." },
  { title: "Let Seller inspect and repair", body: "Seller gets the first opportunity to inspect and repair. Unauthorized third-party work voids coverage on that item." },
  { title: "Genuine emergencies", body: "The exception is an immediate risk of bodily injury or substantial property damage. Give immediate notice, mitigate the damage, and send invoices and photos within 72 hours." },
];

export default function LegacyWarrantyPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <section className="bg-ink-950 text-paper-50">
        <div className="max-w-container mx-auto px-6 lg:px-10 py-14 sm:py-20 grid md:grid-cols-[auto_1fr] items-center gap-10 lg:gap-16">
          <Image
            src="/images/legacy-warranty-logo.png"
            alt="Legacy Warranty by GGRE Team Investments"
            width={1254}
            height={1254}
            sizes="(min-width: 640px) 320px, 224px"
            priority
            className="h-56 w-56 sm:h-80 sm:w-80 mx-auto"
          />
          <div>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.08]">Legacy Warranty</h1>
            <p className="mt-4 text-lg text-gold-300">Powered by GGRE Team Investments</p>
            <p className="mt-6 max-w-xl leading-relaxed text-ink-200">
              A 6-month Limited Seller Workmanship Warranty from GGRE Team Investments LLC (Seller), with a
              $10,000 credit for covered repairs.
            </p>
            <a
              href="#portal-login"
              className="mt-8 inline-flex items-center justify-center bg-gold-600 px-7 py-3.5 text-[13px] font-medium tracking-[0.14em] uppercase text-ink-950 hover:bg-gold-500 transition-colors"
            >
              Property Portal Login
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20">
        <SectionHeading title="How it works" />
        <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-px border border-ink-100 bg-ink-100">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.title} className="bg-paper-50 p-7">
              <dt className="font-display text-xl text-ink-950">{item.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-ink-600">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="portal-login" className="scroll-mt-20 bg-paper-100 py-16 sm:py-20">
        <div className="mx-auto max-w-xl px-6">
          <div className="border-t-4 border-gold-500 bg-paper-50 p-7 sm:p-10 shadow-card">
            <h2 className="font-display text-3xl text-ink-950">Property Portal Login</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              View your credit balance, submit a claim, and follow its status.
            </p>
            <form action="/api/legacy-warranty/login" method="post" className="mt-7 space-y-6">
              <Notice error={param(searchParams, "error")} />
              <Field id="code" label="Property Code" placeholder="LW-XXXXXX" required maxLength={20} autoComplete="username" autoCapitalize="characters" spellCheck={false} />
              <Field id="password" label="Password / PIN" type="password" required maxLength={200} autoComplete="current-password" />
              <button type="submit" className={`${buttonClass} w-full`}>Sign In</button>
            </form>
          </div>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 grid lg:grid-cols-2 gap-14">
        <div>
          <h2 className="font-display text-3xl text-ink-950">What&rsquo;s covered</h2>
          <p className="mt-5 leading-relaxed text-ink-700">
            Material defects in workmanship on items renovated, repaired, installed, replaced, or improved on
            behalf of Seller prior to Close of Escrow.
          </p>
          <p className="mt-4 leading-relaxed text-ink-700">
            Coverage is for workmanship defects only. Once $10,000 in credits has been used, warranty
            obligations are fulfilled.
          </p>
        </div>
        <div>
          <h2 className="font-display text-3xl text-ink-950">What&rsquo;s not covered</h2>
          <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed text-ink-700 marker:text-gold-600">
            {EXCLUSIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink-100">
        <div className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20">
          <SectionHeading title="Making a claim" />
          <div className="mt-10 grid sm:grid-cols-2 gap-x-14 gap-y-9">
            {CLAIM_STEPS.map((step) => (
              <div key={step.title} className="border-l-2 border-gold-500 pl-6">
                <h3 className="font-display text-xl text-ink-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-600">
            <p>
              <strong className="text-ink-950">Disputes and liability.</strong> Good-faith mediation in Clark
              County, NV is required prior to litigation. Maximum legal liability is capped at $12,500.
            </p>
            <p>
              <strong className="text-ink-950">This page is a summary.</strong> The full warranty document
              controls.
            </p>
            <p>
              Questions? Call{" "}
              <TrackedLink href={siteConfig.phoneHref} event="phone_click" className="text-ink-950 underline hover:text-gold-700">
                {siteConfig.phone}
              </TrackedLink>{" "}
              or email{" "}
              <TrackedLink href={`mailto:${siteConfig.email}`} event="email_click" className="text-ink-950 underline hover:text-gold-700">
                {siteConfig.email}
              </TrackedLink>
              .
            </p>
            <p className="pt-6 text-xs">
              <Link href="/legacy-warranty/admin" rel="nofollow" className="text-ink-400 hover:text-gold-700">Team Admin</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
