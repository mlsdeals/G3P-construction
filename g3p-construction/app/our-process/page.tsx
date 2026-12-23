import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import ProcessSteps from "@/components/ProcessSteps";

export const metadata: Metadata = {
  title: "Our Construction Process",
  description:
    "See how G3P Construction runs a Las Vegas project in eight steps, from the first conversation and site walk to the final walkthrough and close-out.",
  alternates: { canonical: "/our-process" },
};

export default function ProcessPage() {
  return (
    <>
      <section className="bg-ink-950 text-paper-50 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-5">
            Our Process
          </p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">Know what happens next.</h1>
          <p className="mt-6 max-w-xl text-ink-200 leading-relaxed">
            A good project shouldn&rsquo;t keep you guessing. These are the eight steps we
            follow, from our first conversation to project close-out.
          </p>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <ProcessSteps />
      </section>

      <section className="bg-paper-100 py-20 text-center">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <SectionHeading align="center" title="Step one is a conversation." />
          <div className="mt-8">
            <CTAButton href="/contact">Request a Project Estimate</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
