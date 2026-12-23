import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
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
      <section className="[overflow-x:clip]">
        <div className="shell grid items-center gap-8 pb-16 pt-10 sm:py-20 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-24">
          <div className="relative mx-auto w-60 sm:w-80 lg:order-2 lg:w-[26rem]">
            <div aria-hidden="true" className="halo absolute -inset-[35%]" />
            <Image
              src="/images/legacy-warranty-logo.png"
              alt="Legacy Warranty by GGRE Team Investments"
              width={1254}
              height={1254}
              sizes="(min-width: 1024px) 416px, (min-width: 640px) 320px, 240px"
              priority
              className="relative w-full rounded-full"
            />
          </div>
          <div className="relative min-w-0">
            <p className="eyebrow rise">6 months · $10,000 credit</p>
            <h1 className="rise mt-5 text-[clamp(3rem,15.2vw,7rem)] leading-[0.94] tracking-[-0.045em]" style={{ "--i": 1 } as React.CSSProperties}>
              <span className="text-gold-metal block">Legacy</span> Warranty
            </h1>
            <p className="rise mt-5 text-lg text-gold-light" style={{ "--i": 2 } as React.CSSProperties}>
              Powered by GGRE Team Investments
            </p>
            <p className="rise mt-4 max-w-xl text-lg leading-relaxed text-silver" style={{ "--i": 3 } as React.CSSProperties}>
              A 6-month Limited Seller Workmanship Warranty from GGRE Team Investments LLC (Seller), with a
              $10,000 credit for covered repairs.
            </p>
            <CTAButton href="#portal-login" className="mt-8 min-h-[62px] w-full text-lg sm:w-auto sm:px-10">
              Property Portal Login
            </CTAButton>
          </div>
        </div>
      </section>

      <div className="rule" />
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="01 · The Terms" title="How it works" />
        <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.title} className="panel reveal p-6 sm:p-7">
              <dt className="text-2xl font-bold uppercase leading-tight tracking-display text-chrome">{item.title}</dt>
              <dd className="mt-3 leading-relaxed text-silver">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="rule" />
      <section id="portal-login" className="scroll-mt-16 py-16 sm:py-24">
        <div className="mx-auto max-w-xl px-5">
          <div className="panel panel-gold p-5 py-8 sm:p-10">
            <p className="eyebrow">02 · Homeowners</p>
            <h2 className="mt-4 text-4xl leading-none">Property Portal Login</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-silver">
              View your credit balance, submit a claim, and follow its status.
            </p>
            <form action="/api/legacy-warranty/login" method="post" className="mt-7 space-y-5">
              <Notice error={param(searchParams, "error")} />
              <Field id="code" label="Property Code" placeholder="LW-XXXXXX" required maxLength={20} autoComplete="username" autoCapitalize="characters" spellCheck={false} />
              <Field id="password" label="Password / PIN" type="password" required maxLength={200} autoComplete="current-password" />
              <button type="submit" className={`${buttonClass} w-full text-lg`}>Sign In</button>
            </form>
          </div>
        </div>
      </section>

      <div className="rule" />
      <section className="shell grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="03 · Coverage" title="What’s covered" />
          <p className="mt-6 text-xl leading-relaxed text-ivory">
            Material defects in workmanship on items renovated, repaired, installed, replaced, or improved on
            behalf of Seller prior to Close of Escrow.
          </p>
          <p className="mt-5 text-[17px] leading-relaxed text-silver">
            Coverage is for workmanship defects only. Once $10,000 in credits has been used, warranty
            obligations are fulfilled.
          </p>
        </div>
        <div>
          <SectionHeading eyebrow="04 · Exclusions" title="What’s not covered" />
          <ul className="mt-6 border-b border-chrome/[0.14]">
            {EXCLUSIONS.map((item) => (
              <li key={item} className="flex gap-4 border-t border-chrome/[0.14] py-4 text-[17px] leading-relaxed text-silver">
                <span aria-hidden="true" className="font-mono text-gold">×</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="rule" />
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="05 · Claims" title="Making a claim" />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2">
          {CLAIM_STEPS.map((step, i) => (
            <li key={step.title} className="panel reveal p-6 sm:p-8">
              <span aria-hidden="true" className="font-mono text-sm font-bold tracking-mono text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-2xl leading-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-silver">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 max-w-3xl space-y-4 leading-relaxed text-silver">
          <p>
            <strong className="text-chrome">Disputes and liability.</strong> Good-faith mediation in Clark
            County, NV is required prior to litigation. Maximum legal liability is capped at $12,500.
          </p>
          <p>
            <strong className="text-chrome">This page is a summary.</strong> The full warranty document
            controls.
          </p>
          <p>Questions? Call or email us.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink href={siteConfig.phoneHref} event="phone_click" className="btn btn-outline font-mono">
              {siteConfig.phone}
            </TrackedLink>
            <TrackedLink href={`mailto:${siteConfig.email}`} event="email_click" className="btn btn-outline">
              {siteConfig.email}
            </TrackedLink>
          </div>
          <Link href="/legacy-warranty/admin" rel="nofollow" className="tap pt-4 text-sm text-muted">Team Admin</Link>
        </div>
      </section>
    </>
  );
}
