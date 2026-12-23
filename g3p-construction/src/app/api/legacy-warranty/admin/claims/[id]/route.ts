import { prisma } from "@/lib/prisma";
import {
  fromHundredths,
  isClaimStatus,
  laborCents,
  parseHundredths,
  readForm,
  redirectTo,
  text,
  toHundredths,
  tryDb,
} from "@/lib/warranty";
import { isAdmin } from "@/lib/warranty-auth";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return redirectTo("/legacy-warranty/admin?error=session");

  const { id } = params;
  const form = await readForm(req);

  // Return to the same filtered list, at the claim that was edited.
  const back = (key: "error" | "success", code: string) => {
    const query = new URLSearchParams({ [key]: code });
    for (const name of ["property", "status"]) {
      const value = form ? text(form, `filter-${name}`, 60) : "";
      if (value) query.set(name, value);
    }
    return redirectTo(`/legacy-warranty/admin?${query}#claims`);
  };

  if (!form) return back("error", "claim_costs");
  const status = form.get("status");
  if (!isClaimStatus(status)) return back("error", "not_found");

  const hours = parseHundredths(text(form, "laborHours", 20), 6);
  const materials = parseHundredths(text(form, "materialsCost", 20), 8);
  if (hours === undefined || materials === undefined) return back("error", "claim_costs");
  const deduction = laborCents(hours ?? 0) + (materials ?? 0);

  const result = await tryDb(() =>
    prisma.$transaction(async (tx) => {
      const claim = await tx.warrantyClaim.findUnique({ where: { id }, select: { propertyId: true } });
      if (!claim) return "not_found" as const;

      // Updating the property first locks its row. Two claims saved at the same
      // moment then run one after the other and cannot jointly exceed the cap.
      const property = await tx.warrantyProperty.update({
        where: { id: claim.propertyId },
        data: { updatedAt: new Date() },
        select: { creditCap: true },
      });
      const others = await tx.warrantyClaim.findMany({
        where: { propertyId: claim.propertyId, id: { not: id } },
        select: { creditDeducted: true },
      });
      const usedElsewhere = others.reduce((sum, other) => sum + toHundredths(other.creditDeducted), 0);
      if (usedElsewhere + deduction > toHundredths(property.creditCap)) return "claim_cap" as const;

      await tx.warrantyClaim.update({
        where: { id },
        data: {
          status,
          laborHours: hours === null ? null : fromHundredths(hours),
          materialsCost: materials === null ? null : fromHundredths(materials),
          creditDeducted: fromHundredths(deduction),
          teamNotes: text(form, "teamNotes", 4000) || null,
        },
      });
      return "claim_saved" as const;
    })
  );

  if (!result.ok) return back("error", "unavailable");
  return back(result.data === "claim_saved" ? "success" : "error", result.data);
}
