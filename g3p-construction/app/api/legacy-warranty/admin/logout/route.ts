import { redirectTo } from "@/lib/warranty";
import { endAdminSession } from "@/lib/warranty-auth";

export async function POST() {
  endAdminSession();
  return redirectTo("/legacy-warranty/admin");
}
