import { prisma } from "@/lib/prisma";
import { MIN_PASSWORD, normalizeUsername, readForm, redirectTo, text, tryDb } from "@/lib/warranty";
import { findPropertyByLogin, isUniqueViolation } from "@/lib/warranty-login";
import { parsePropertyForm } from "@/lib/warranty-property-form";
import {
  generateLoginCode,
  hashPassword,
  isAdmin,
  stashCredentials,
} from "@/lib/warranty-auth";

const fail = (code: string) => redirectTo(`/legacy-warranty/admin?error=${code}`);

export async function POST(req: Request) {
  if (!isAdmin()) return fail("session");

  const form = await readForm(req);
  const parsed = form && parsePropertyForm(form);
  if (!parsed) return fail("property_fields");

  const typedUsername = text(form, "loginCode", 200);
  const username = normalizeUsername(typedUsername);
  if (typedUsername && !username) return fail("username_invalid");

  // Blank leaves the property pending: the buyer sets a password on first login.
  const password = text(form, "initialPassword", 200);
  if (password && password.length < MIN_PASSWORD) return fail("password_short");
  const access = password
    ? { passwordHash: hashPassword(password), activatedAt: new Date() }
    : { passwordHash: null, activatedAt: null };

  const created = await tryDb(async () => {
    if (username && (await findPropertyByLogin(username))) return null;
    for (let attempt = 1; ; attempt++) {
      try {
        return await prisma.warrantyProperty.create({
          data: { ...parsed.data, loginCode: username || generateLoginCode(), ...access },
        });
      } catch (err) {
        if (!isUniqueViolation(err)) throw err;
        if (username) return null;
        // The random login code is already taken, so draw another.
        if (attempt >= 5) throw err;
      }
    }
  });
  if (!created.ok) return fail("unavailable");
  if (!created.data) return fail("username_taken");
  if (!password) return redirectTo("/legacy-warranty/admin?success=property_created_pending");

  const { address, loginCode } = created.data;
  const token = stashCredentials({ address, loginCode, password });
  return redirectTo(`/legacy-warranty/admin?success=property_created&credentials=${token}`);
}
