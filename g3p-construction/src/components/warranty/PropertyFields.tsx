import { DEFAULT_CREDIT_CAP, MIN_PASSWORD, toDateInput } from "@/lib/warranty";
import AddressAndUsername from "./AddressAndUsername";
import { inputClass, labelClass } from "./ui";

type Values = {
  address: string;
  loginCode: string;
  buyerName: string;
  buyerEmail: string | null;
  buyerPhone: string | null;
  closeOfEscrow: Date;
  creditCap: { toFixed(digits: number): string };
  notes: string | null;
};

/** Inputs shared by the create and edit property forms. idPrefix keeps ids unique on the page. */
export default function PropertyFields({ idPrefix, values }: { idPrefix: string; values?: Values }) {
  const fields = [
    { name: "buyerName", label: "Buyer Name", value: values?.buyerName, required: true, maxLength: 200 },
    { name: "buyerEmail", label: "Buyer Email", value: values?.buyerEmail, type: "email", maxLength: 200 },
    { name: "buyerPhone", label: "Buyer Phone", value: values?.buyerPhone, type: "tel", maxLength: 40 },
    {
      name: "closeOfEscrow",
      label: "Close of Escrow Date",
      value: values && toDateInput(values.closeOfEscrow),
      type: "date",
      required: true,
    },
    {
      name: "creditCap",
      label: "Coverage Cap ($)",
      value: values?.creditCap.toFixed(2) ?? DEFAULT_CREDIT_CAP,
      required: true,
      inputMode: "decimal" as const,
    },
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <AddressAndUsername idPrefix={idPrefix} address={values?.address} loginCode={values?.loginCode} />
      {fields.map(({ name, label, value, ...input }) => (
        <div key={name}>
          <label htmlFor={`${idPrefix}-${name}`} className={labelClass}>
            {label} {input.required && <span className="text-gold">*</span>}
          </label>
          <input id={`${idPrefix}-${name}`} name={name} defaultValue={value ?? ""} className={inputClass} {...input} />
        </div>
      ))}
      {!values && (
        <div>
          <label htmlFor={`${idPrefix}-initialPassword`} className={labelClass}>Initial Password (optional)</label>
          <input
            id={`${idPrefix}-initialPassword`}
            name="initialPassword"
            minLength={MIN_PASSWORD}
            maxLength={200}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-describedby={`${idPrefix}-initialPassword-help`}
            className={inputClass}
          />
          <p id={`${idPrefix}-initialPassword-help`} className="mt-2 text-sm leading-relaxed text-muted">
            Leave blank so the buyer activates on first login with their email, phone, and own password.
          </p>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={`${idPrefix}-notes`} className={labelClass}>Internal Notes</label>
        <textarea id={`${idPrefix}-notes`} name="notes" rows={2} maxLength={4000} defaultValue={values?.notes ?? ""} className={inputClass} />
      </div>
    </div>
  );
}
