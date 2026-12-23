import { DEFAULT_CREDIT_CAP, toDateInput } from "@/lib/warranty";
import { inputClass, labelClass } from "./ui";

type Values = {
  address: string;
  buyerName: string;
  buyerEmail: string | null;
  closeOfEscrow: Date;
  creditCap: { toFixed(digits: number): string };
  notes: string | null;
};

/** Inputs shared by the create and edit property forms. idPrefix keeps ids unique on the page. */
export default function PropertyFields({ idPrefix, values }: { idPrefix: string; values?: Values }) {
  const fields = [
    { name: "address", label: "Property Address", value: values?.address, required: true, maxLength: 300 },
    { name: "buyerName", label: "Buyer Name", value: values?.buyerName, required: true, maxLength: 200 },
    { name: "buyerEmail", label: "Buyer Email", value: values?.buyerEmail, type: "email", maxLength: 200 },
    {
      name: "closeOfEscrow",
      label: "Close of Escrow Date",
      value: values && toDateInput(values.closeOfEscrow),
      type: "date",
      required: true,
    },
    {
      name: "creditCap",
      label: "Credit Cap ($)",
      value: values?.creditCap.toFixed(2) ?? DEFAULT_CREDIT_CAP,
      required: true,
      inputMode: "decimal" as const,
    },
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {fields.map(({ name, label, value, ...input }) => (
        <div key={name}>
          <label htmlFor={`${idPrefix}-${name}`} className={labelClass}>
            {label} {input.required && <span className="text-gold-700">*</span>}
          </label>
          <input id={`${idPrefix}-${name}`} name={name} defaultValue={value ?? ""} className={inputClass} {...input} />
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor={`${idPrefix}-notes`} className={labelClass}>Internal Notes</label>
        <textarea id={`${idPrefix}-notes`} name="notes" rows={2} maxLength={4000} defaultValue={values?.notes ?? ""} className={inputClass} />
      </div>
    </div>
  );
}
