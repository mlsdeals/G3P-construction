import CTAButton from "@/components/CTAButton";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[calc(100svh-64px)] flex-col items-center justify-center py-20 text-center">
      <p aria-hidden="true" className="rise text-gold-metal text-[clamp(8rem,44vw,22rem)] font-bold leading-[0.8] tracking-[-0.06em]">
        404
      </p>
      <h1 className="rise mt-8 text-4xl leading-none sm:text-6xl">Page not found.</h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-silver">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:flex-row">
        <CTAButton href="/">Back to Home</CTAButton>
        <CTAButton href="/projects" variant="secondary">Explore Projects</CTAButton>
      </div>
    </section>
  );
}
