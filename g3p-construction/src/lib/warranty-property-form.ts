import { fromHundredths, isEmail, isPhone, parseDateInput, parseHundredths, text } from "@/lib/warranty";

/** Validates the property fields shared by the admin create and edit forms. */
export function parsePropertyForm(form: FormData) {
  const address = text(form, "address", 300);
  const buyerName = text(form, "buyerName", 200);
  const buyerEmail = text(form, "buyerEmail", 200);
  const buyerPhone = text(form, "buyerPhone", 40);
  const closeOfEscrow = parseDateInput(text(form, "closeOfEscrow", 10));
  const capCents = parseHundredths(text(form, "creditCap", 20), 8);

  if (!address || !buyerName || !closeOfEscrow || !capCents) return null;
  if (buyerEmail && !isEmail(buyerEmail)) return null;
  if (buyerPhone && !isPhone(buyerPhone)) return null;

  return {
    capCents,
    data: {
      address,
      buyerName,
      buyerEmail: buyerEmail || null,
      buyerPhone: buyerPhone || null,
      closeOfEscrow,
      creditCap: fromHundredths(capCents),
      notes: text(form, "notes", 4000) || null,
    },
  };
}
