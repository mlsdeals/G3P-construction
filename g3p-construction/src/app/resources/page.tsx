import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import { articles } from "@/lib/articles-data";

export const metadata: Metadata = {
  title: "Las Vegas Remodeling & Construction Resources",
  description:
    "Practical guidance from G3P Construction for Las Vegas homeowners and investors planning a remodel or renovation.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-chrome/[0.14] py-20">
        <div className="shell">
          <p className="eyebrow mb-5">Resources</p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">
            Plan your project with confidence.
          </h1>
          <p className="mt-6 max-w-xl text-silver leading-relaxed">
            Practical advice to help Las Vegas homeowners and investors ask better questions and
            make better decisions before work begins.
          </p>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <SectionHeading eyebrow="Articles" title="Start here" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/resources/${article.slug}`}
              className="group border border-chrome/[0.14] p-7 hover:border-gold transition-colors"
            >
              <span className="text-xs font-medium tracking-[0.14em] uppercase text-gold">
                {article.category}
              </span>
              <h3 className="mt-3 font-display text-lg text-chrome group-hover:text-gold-light">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-silver">{article.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-chrome/[0.14] bg-carbon/70 py-20">
        <div className="shell flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <SectionHeading
            title="Have a question about your project?"
            description="Permits, budgets, bids, or where to begin: tell us what you're planning and we'll talk it through."
          />
          <CTAButton href="/contact">Request a Project Estimate</CTAButton>
        </div>
      </section>
    </>
  );
}
