import CTAButton from "./CTAButton";
import SectionHeading from "./SectionHeading";

/** Closing call to action shared by inner pages. */
export default function CTABand({ title, description }: { title: string; description?: string }) {
  return (
    <section className="shell pb-20 sm:pb-28">
      <div className="panel panel-gold flex flex-col gap-8 p-6 py-10 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
        <SectionHeading title={title} description={description} />
        <CTAButton href="/#estimate" className="w-full shrink-0 sm:w-auto">Request Estimate</CTAButton>
      </div>
    </section>
  );
}
