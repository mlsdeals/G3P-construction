import { prisma } from "@/lib/prisma";
import { normalizeUsername, readForm, redirectTo, text, toHundredths, tryDb } from "@/lib/warranty";
import { findPropertyByLogin, isUniqueViolation } from "@/lib/warranty-login";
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
    case "reset-activation":
      return resetActivation(id);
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

  // Blank keeps the current username.
  const typedUsername = text(form, "loginCode", 200);
  const username = normalizeUsername(typedUsername);
  if (typedUsername && !username) return back("error=username_invalid");

  const save = () =>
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
      if (username) {
        const holder = await findPropertyByLogin(username, { db: tx, exceptId: id });
        if (holder) return "error=username_taken";
      }
      await tx.warrantyProperty.update({
        where: { id },
        data: { ...parsed.data, ...(username ? { loginCode: username } : {}) },
      });
      return "success=property_saved";
    });

  const result = await tryDb(() =>
    save().catch((err) => {
      if (isUniqueViolation(err)) return "error=username_taken";
      throw err;
    })
  );
  return back(result.ok ? result.data : "error=unavailable");
}

async function resetPassword(id: string) {
  const password = generatePassword();
  const passwordHash = hashPassword(password);
  const result = await tryDb(async () => {
    const property = await prisma.warrantyProperty.findUnique({ where: { id } });
    if (!property) return null;
    // Giving a pending property a password also activates it.
    const activatedAt = property.passwordHash ? property.activatedAt : new Date();
    return prisma.warrantyProperty.update({ where: { id }, data: { passwordHash, activatedAt } });
  });
  if (!result.ok) return back("error=unavailable");
  if (!result.data) return back("error=not_found");

  const { address, loginCode } = result.data;
  const token = stashCredentials({ address, loginCode, password });
  return back(`success=property_reset&credentials=${token}`);
}

/** Back to pending. Contact details and claims are kept. */
async function resetActivation(id: string) {
  const result = await tryDb(() =>
    prisma.warrantyProperty.updateMany({ where: { id }, data: { passwordHash: null, activatedAt: null } })
  );
  if (!result.ok) return back("error=unavailable");
  if (result.data.count === 0) return back("error=not_found");
  return back("success=property_activation_reset");
}

async function setActive(id: string, active: boolean) {
  const result = await tryDb(() => prisma.warrantyProperty.updateMany({ where: { id }, data: { active } }));
  if (!result.ok) return back("error=unavailable");
  if (result.data.count === 0) return back("error=not_found");
  return back(`success=${active ? "property_reactivated" : "property_deactivated"}`);
}
