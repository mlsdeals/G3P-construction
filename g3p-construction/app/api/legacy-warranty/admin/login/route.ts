import { readForm, redirectTo } from "@/lib/warranty";
import {
  adminLoginEnabled,
  clearFailures,
  isThrottled,
  recordFailure,
  startAdminSession,
  verifyAdminPassword,
} from "@/lib/warranty-auth";

const fail = (code: string) => redirectTo(`/legacy-warranty/admin?error=${code}`);

export async function POST(req: Request) {
  if (!adminLoginEnabled()) return fail("admin_disabled");
  if (isThrottled("admin", req)) return fail("throttled");

  const form = await readForm(req);
  const raw = form?.get("password");
  if (typeof raw !== "string" || !verifyAdminPassword(raw)) {
    recordFailure("admin", req);
    return fail("admin_invalid");
  }

  clearFailures("admin", req);
  startAdminSession();
  return redirectTo("/legacy-warranty/admin");
}
