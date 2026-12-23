import { prisma } from "@/lib/prisma";
import { readForm, redirectTo, toHundredths, tryDb } from "@/lib/warranty";
import { parsePropertyForm } from "@/lib/warranty-property-form";
import { generatePassword, hashPassword, isAdmin, stashCredentials } from "@/lib/warranty-auth";

const back = (query: string) => redirectTo(`/legacy-warranty/admin?${query}`);

export async function POST(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return back("error=session");

  const { id } = params;
  const form = await readForm(req);

  switch (form?.get("intent")) {
    case "edit":
      return edit(id, form);
    case "reset-password":
      return resetPassword(id);
    case "deactivate":
      return setActive(id, false);
    case "reactivate":
      return setActive(id, true);
    default:
      return back("error=not_found");
  }
}

async function edit(id: string, form: FormData) {
  const parsed = parsePropertyForm(form);
  if (!parsed) return back("error=property_fields");

  const result = await tryDb(() =>
    prisma.$transaction(async (tx) => {
      // Updating first locks the row, so no claim can be charged in between.
      const { count } = await tx.warrantyProperty.updateMany({ where: { id }, data: { updatedAt: new Date() } });
      if (count === 0) return "error=not_found";
      const claims = await tx.warrantyClaim.findMany({
        where: { propertyId: id },
        select: { creditDeducted: true },
      });
      const used = claims.reduce((sum, claim) => sum + toHundredths(claim.creditDeducted), 0);
      if (parsed.capCents < used) return "error=property_cap";
      await tx.warrantyProperty.update({ where: { id }, data: parsed.data });
      return "success=property_saved";
    })
  );
  return back(result.ok ? result.data : "error=unavailable");
}

async function resetPassword(id: string) {
  const password = generatePassword();
  const passwordHash = hashPassword(password);
  const result = await tryDb(async () => {
    const { count } = await prisma.warrantyProperty.updateMany({ where: { id }, data: { passwordHash } });
    return count ? prisma.warrantyProperty.findUnique({ where: { id } }) : null;
  });
  if (!result.ok) return back("error=unavailable");
  if (!result.data) return back("error=not_found");

  const { address, loginCode } = result.data;
  const token = stashCredentials({ address, loginCode, password });
  return back(`success=property_reset&credentials=${token}`);
}

async function setActive(id: string, active: boolean) {
  const result = await tryDb(() => prisma.warrantyProperty.updateMany({ where: { id }, data: { active } }));
  if (!result.ok) return back("error=unavailable");
  if (result.data.count === 0) return back("error=not_found");
  return back(`success=${active ? "property_reactivated" : "property_deactivated"}`);
}
