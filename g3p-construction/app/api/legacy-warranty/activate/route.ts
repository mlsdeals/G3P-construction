import { prisma } from "@/lib/prisma";
import {
  MIN_PASSWORD,
  isEmail,
  isPhone,
  messageFor,
  normalizeUsername,
  readFields,
  redirectTo,
  text,
  tryDb,
} from "@/lib/warranty";
import { findPropertyByLogin, loginStepUrl } from "@/lib/warranty-login";
import {
  clearFailures,
  hashPassword,
  isThrottled,
  recordFailure,
  sessionsConfigured,
  startPropertySession,
} from "@/lib/warranty-auth";

const PORTAL = "/legacy-warranty/portal";

/** First login: the buyer sets a password and leaves their contact details. */
export async function POST(req: Request) {
  const { json, form } = await readFields(req);
  const field = (key: string, maxLength: number) => (form ? text(form, key, maxLength) : "");
  const username = normalizeUsername(field("username", 200));

  // `step` is where a plain form post lands; by default it stays on activation.
  const fail = (code: string, status: number, step: { activate?: string; username?: string } = { activate: username }) =>
    json
      ? Response.json({ ok: false, error: messageFor(code) }, { status })
      : redirectTo(loginStepUrl({ error: code, ...step }));

  if (!sessionsConfigured()) return fail("not_configured", 503);
  if (isThrottled("property", req)) return fail("throttled", 429);

  const found = await tryDb(() => findPropertyByLogin(username));
  if (!found.ok) return fail("unavailable", 503);
  const property = found.data;
  if (!property?.active) {
    recordFailure("property", req);
    return fail("username_not_found", 404, {});
  }
  if (property.passwordHash !== null) return fail("already_activated", 409, { username });

  const buyerName = field("buyerName", 200);
  const buyerEmail = field("email", 200);
  const buyerPhone = field("phone", 40);
  // Trimmed the same way as at login, so the two always agree.
  const password = field("password", 200);
  if (!isEmail(buyerEmail)) return fail("activate_email", 400);
  if (!isPhone(buyerPhone)) return fail("activate_phone", 400);
  if (password.length < MIN_PASSWORD) return fail("password_short", 400);
  if (password !== field("confirmPassword", 200)) return fail("password_mismatch", 400);

  const passwordHash = hashPassword(password);
  // Matching on the null hash lets only one of two simultaneous requests win.
  const updated = await tryDb(() =>
    prisma.warrantyProperty.updateMany({
      where: { id: property.id, active: true, passwordHash: null },
      data: { passwordHash, buyerEmail, buyerPhone, activatedAt: new Date(), ...(buyerName ? { buyerName } : {}) },
    })
  );
  if (!updated.ok) return fail("unavailable", 503);
  if (updated.data.count !== 1) return fail("already_activated", 409, { username });

  clearFailures("property", req);
  startPropertySession(property.id);
  return json ? Response.json({ ok: true, redirect: PORTAL }) : redirectTo(PORTAL);
}
