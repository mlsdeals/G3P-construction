import { normalizeUsername, readForm, redirectTo, text, tryDb } from "@/lib/warranty";
import { findPropertyByLogin, loginStepUrl } from "@/lib/warranty-login";
import {
  clearFailures,
  isThrottled,
  recordFailure,
  rejectUnknownLogin,
  sessionsConfigured,
  startPropertySession,
  verifyPassword,
} from "@/lib/warranty-auth";

const fail = (error: string, username = "") => redirectTo(loginStepUrl({ error, username }));

export async function POST(req: Request) {
  if (!sessionsConfigured()) return fail("not_configured");
  if (isThrottled("property", req)) return fail("throttled");

  const form = await readForm(req);
  const username = form ? normalizeUsername(text(form, "code", 200)) : "";
  const password = form ? text(form, "password", 200) : "";
  if (!username) return fail("invalid");

  const found = await tryDb(() => findPropertyByLogin(username));
  if (!found.ok) return fail("unavailable", username);

  const property = found.data;
  if (property?.active && !property.passwordHash) {
    return redirectTo(loginStepUrl({ activate: property.loginCode }));
  }
  if (!password) return fail("invalid", username);

  const matches = property?.passwordHash ? verifyPassword(password, property.passwordHash) : rejectUnknownLogin(password);
  if (!property || !matches || !property.active) {
    recordFailure("property", req);
    return fail("invalid", username);
  }

  clearFailures("property", req);
  startPropertySession(property.id);
  return redirectTo("/legacy-warranty/portal");
}
