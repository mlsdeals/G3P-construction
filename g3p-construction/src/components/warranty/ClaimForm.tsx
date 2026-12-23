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
      className="mt-8 space-y-6 border border-ink-100 p-6 sm:p-10"
    >
      <Field id="title" label="Issue Title" required maxLength={150} />
      <div>
        <label htmlFor="description" className={labelClass}>
          Description <span className="text-gold-700">*</span>
        </label>
        <textarea id="description" name="description" required maxLength={4000} rows={5} className={inputClass} />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
    <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-700">
      <input type="checkbox" name={name} value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-gold-700" />
      <span>{children}</span>
    </label>
  );
}
