import { toDateInput, today } from "@/lib/warranty";
import PhotoInput from "./PhotoInput";
import SubmitButton from "./SubmitButton";
import { Field, buttonClass, inputClass, labelClass } from "./ui";

const CATEGORIES = ["Plumbing", "Electrical", "HVAC", "Flooring", "Tile", "Drywall & Paint", "Cabinets & Countertops", "Doors & Windows", "Roofing", "Exterior", "Other"];

export default function ClaimForm() {
  return (
    <form
      action="/api/legacy-warranty/claims"
      method="post"
      encType="multipart/form-data"
      className="panel mt-7 space-y-5 p-5 sm:p-10"
    >
      <Field id="title" label="Issue Title" required maxLength={150} />
      <div>
        <label htmlFor="description" className={labelClass}>
          Description <span className="text-gold">*</span>
        </label>
        <textarea id="description" name="description" required maxLength={4000} rows={5} className={inputClass} />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div>
          <label htmlFor="category" className={labelClass}>Category</label>
          <select id="category" name="category" defaultValue="" className={inputClass}>
            <option value="">Select…</option>
            {CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>
        <Field id="location" label="Location in Home" maxLength={120} />
        <Field id="dateDiscovered" label="Date Discovered" type="date" required max={toDateInput(today())} />
      </div>
      <div>
        <label htmlFor="photos" className={labelClass}>Photos</label>
        <PhotoInput id="photos" className={inputClass} />
      </div>
      <Check name="achosaChecked">
        I have first checked coverage with Achosa and any applicable manufacturer/third-party warranties.
      </Check>
      <Check name="noticeAcknowledged">
        I understand that written notice of a claim is required within 7 calendar days of discovering the issue.
      </Check>
      <SubmitButton pendingLabel="Submitting…" className={`${buttonClass} w-full sm:w-auto`}>
        Submit Claim
      </SubmitButton>
    </form>
  );
}

function Check({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-start gap-4 rounded-xl border border-chrome/[0.14] bg-obsidian/50 p-4 text-[15px] leading-relaxed text-silver transition-colors has-[:checked]:border-gold/60">
      <input type="checkbox" name={name} value="yes" required className="mt-0.5 h-6 w-6 shrink-0 accent-gold" />
      <span>{children}</span>
    </label>
  );
}
