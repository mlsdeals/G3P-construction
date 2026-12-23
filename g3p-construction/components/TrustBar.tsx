// NOTE: "Licensed & Insured" is intentionally left off this public-facing
// list until the Nevada contractor license number is confirmed against the
// NSCB license search. Claiming licensure before that's verified is a real
// liability. Add it back once confirmed.
const items = [
  "Las Vegas Based",
  "Residential Construction",
  "Remodeling & Renovation",
  "Investment Properties",
];

export default function TrustBar() {
  return (
    <div className="border-y border-chrome/[0.14] border-y border-chrome/[0.14] bg-carbon/70">
      <div className="shell py-5">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {items.map((item) => (
            <span
              key={item}
              className="text-[12px] font-medium tracking-[0.14em] uppercase text-silver"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
