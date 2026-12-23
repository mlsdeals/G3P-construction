type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export default function SectionHeading({ eyebrow, title, description, align = "left", as: Heading = "h2" }: Props) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-3xl ${isCenter ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${isCenter ? "justify-center" : ""}`}>{eyebrow}</p>}
      <Heading className="text-[2.1rem] leading-[1] sm:text-5xl lg:text-[3.5rem]">{title}</Heading>
      {description && (
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-silver">{description}</p>
      )}
    </div>
  );
}
