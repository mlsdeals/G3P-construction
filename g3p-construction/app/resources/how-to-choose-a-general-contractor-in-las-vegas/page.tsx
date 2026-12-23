import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "How to Choose a General Contractor in Las Vegas",
  description:
    "Five checks to make before hiring a Las Vegas general contractor: the license, the written scope, change orders, site supervision, and bids.",
  alternates: { canonical: "/resources/how-to-choose-a-general-contractor-in-las-vegas" },
};

export default function ArticlePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Choose a General Contractor in Las Vegas",
    description:
      "Five checks to make before hiring a Las Vegas general contractor: the license, the written scope, change orders, site supervision, and bids.",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    datePublished: "2026-10-01",
    dateModified: "2026-12-22",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <nav className="text-xs text-ink-400 mb-6">
          <Link href="/" className="hover:text-gold-700">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/resources" className="hover:text-gold-700">Resources</Link>
        </nav>

        <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-700 mb-5">
          Contractor Education
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-ink-950 leading-tight">
          How to Choose a General Contractor in Las Vegas
        </h1>
        <p className="mt-6 text-sm text-ink-400">Published October 1, 2026</p>

        <div className="mt-10 prose-content space-y-6 text-ink-700 leading-relaxed">
          <p>
            A review score and a gut feeling might be enough to pick a restaurant. A
            renovation deserves a closer look. These five checks will help you hire a
            contractor with confidence and avoid expensive surprises.
          </p>

          <h2 className="font-display text-2xl text-ink-950 pt-4">1. Confirm the license directly with the state</h2>
          <p>
            In Nevada, contractors performing work above certain thresholds are required to
            hold a license through the Nevada State Contractors Board (NSCB). Ask for the
            license number, then look it up on the NSCB&rsquo;s license search to confirm
            it&rsquo;s active, in good standing, and covers the work you need.
          </p>

          <h2 className="font-display text-2xl text-ink-950 pt-4">2. Ask for a written scope, not a verbal estimate</h2>
          <p>
            A real estimate names the work being done, the materials involved, and what&rsquo;s
            excluded. A round number with no written scope behind it can&rsquo;t hold either of
            you accountable once work starts.
          </p>

          <h2 className="font-display text-2xl text-ink-950 pt-4">3. Ask how change orders are handled</h2>
          <p>
            Renovations can uncover surprises once walls are opened or flooring comes up.
            Your contractor should document the change, explain what it does to cost and
            schedule, and get your sign-off before doing the extra work.
          </p>

          <h2 className="font-display text-2xl text-ink-950 pt-4">4. Ask who is actually on site day to day</h2>
          <p>
            Some contractors sell the job, then hand it to subcontractors with minimal
            oversight. Ask who will manage the site each day and how often you&rsquo;ll hear from
            them. A clear answer is a good sign of how the project will run.
          </p>

          <h2 className="font-display text-2xl text-ink-950 pt-4">5. Compare bids on scope, not just price</h2>
          <p>
            A low bid may leave out something the others include. Look for a different grade
            of material, a smaller scope, or an allowance that won&rsquo;t cover the selections
            you want. Line up bids item by item before deciding
            on price alone.
          </p>

          <h2 className="font-display text-2xl text-ink-950 pt-4">The bottom line</h2>
          <p>
            A contractor worth hiring will welcome every one of these questions. If the
            answers are vague or impatient, you&rsquo;ve learned something important before
            signing anything.
          </p>
        </div>

        <div className="mt-14 border-t border-ink-100 pt-10">
          <h3 className="font-display text-2xl text-ink-950">Planning a project in the Las Vegas Valley?</h3>
          <p className="mt-3 text-ink-600">Bring us your questions. We&rsquo;ll talk through scope and next steps.</p>
          <div className="mt-6">
            <CTAButton href="/contact">Request a Project Estimate</CTAButton>
          </div>
        </div>
      </article>
    </>
  );
}
