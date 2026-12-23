import { prisma } from "@/lib/prisma";
import { readForm, redirectTo, text, tryDb } from "@/lib/warranty";
import {
  clearFailures,
  isThrottled,
  recordFailure,
  rejectUnknownLogin,
  sessionsConfigured,
  startPropertySession,
  verifyPassword,
} from "@/lib/warranty-auth";

const fail = (code: string) => redirectTo(`/legacy-warranty?error=${code}#portal-login`);

export async function POST(req: Request) {
  if (!sessionsConfigured()) return fail("not_configured");
  if (isThrottled("property", req)) return fail("throttled");

  const form = await readForm(req);
  const loginCode = form ? text(form, "code", 20).toUpperCase() : "";
  const password = form ? text(form, "password", 200) : "";
  if (!loginCode || !password) return fail("invalid");

  const found = await tryDb(() => prisma.warrantyProperty.findUnique({ where: { loginCode } }));
  if (!found.ok) return fail("unavailable");

  const property = found.data;
  const matches = property ? verifyPassword(password, property.passwordHash) : rejectUnknownLogin(password);
  if (!property || !matches || !property.active) {
    recordFailure("property", req);
    return fail("invalid");
  }

  clearFailures("property", req);
  startPropertySession(property.id);
  return redirectTo("/legacy-warranty/portal");
}
