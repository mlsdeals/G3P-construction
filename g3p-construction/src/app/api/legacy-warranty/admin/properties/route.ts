import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { readForm, redirectTo, tryDb } from "@/lib/warranty";
import { parsePropertyForm } from "@/lib/warranty-property-form";
import {
  generateLoginCode,
  generatePassword,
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

  const password = generatePassword();
  const passwordHash = hashPassword(password);

  const created = await tryDb(async () => {
    for (let attempt = 1; ; attempt++) {
      try {
        return await prisma.warrantyProperty.create({
          data: { ...parsed.data, loginCode: generateLoginCode(), passwordHash },
        });
      } catch (err) {
        // P2002: the random login code is already taken, so draw another.
        const taken = err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002";
        if (!taken || attempt >= 5) throw err;
      }
    }
  });
  if (!created.ok) return fail("unavailable");

  const { address, loginCode } = created.data;
  const token = stashCredentials({ address, loginCode, password });
  return redirectTo(`/legacy-warranty/admin?success=property_created&credentials=${token}`);
}
