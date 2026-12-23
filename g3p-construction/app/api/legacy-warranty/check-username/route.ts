import { messageFor, readFields, redirectTo, text, tryDb } from "@/lib/warranty";
import { findPropertyByLogin, loginStepUrl } from "@/lib/warranty-login";
import { isThrottled, recordFailure } from "@/lib/warranty-auth";

/**
 * Tells the login form which step comes next. Never returns contact details or
 * claims. A browser submitting the plain form (no JavaScript) is redirected to
 * the matching step instead of being shown JSON.
 */
export async function POST(req: Request) {
  const { json, form } = await readFields(req);
  const browserForm = !json && (req.headers.get("accept") ?? "").includes("text/html");

  const fail = (code: string, status: number) =>
    browserForm
      ? redirectTo(loginStepUrl({ error: code }))
      : Response.json({ ok: false, error: messageFor(code) }, { status });

  if (isThrottled("property", req)) return fail("throttled", 429);

  const username = form ? text(form, "username", 200) : "";
  const found = await tryDb(() => findPropertyByLogin(username));
  if (!found.ok) return fail("unavailable", 503);

  const property = found.data;
  if (!property?.active) {
    if (username) recordFailure("property", req);
    return browserForm ? fail("username_not_found", 404) : Response.json({ exists: false });
  }

  const { address: propertyAddress, buyerName, loginCode } = property;
  const needsActivation = property.passwordHash === null;
  if (browserForm) {
    return redirectTo(loginStepUrl(needsActivation ? { activate: loginCode } : { username: loginCode }));
  }
  return Response.json(
    needsActivation
      ? { exists: true, needsActivation, propertyAddress, buyerName }
      : { exists: true, needsActivation, propertyAddress }
  );
}
