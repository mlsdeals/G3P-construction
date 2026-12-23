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
      <section className="bg-ink-950 text-paper-50 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-5">Resources</p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">
            Plan your project with confidence.
          </h1>
          <p className="mt-6 max-w-xl text-ink-200 leading-relaxed">
            Practical advice to help Las Vegas homeowners and investors ask better questions and
            make better decisions before work begins.
          </p>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <SectionHeading eyebrow="Articles" title="Start here" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/resources/${article.slug}`}
              className="group border border-ink-100 p-7 hover:border-gold-500 transition-colors"
            >
              <span className="text-xs font-medium tracking-[0.14em] uppercase text-gold-700">
                {article.category}
              </span>
              <h3 className="mt-3 font-display text-lg text-ink-950 group-hover:text-gold-700">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{article.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-paper-100 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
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
