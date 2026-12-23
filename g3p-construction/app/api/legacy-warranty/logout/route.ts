import { redirectTo } from "@/lib/warranty";
import { endPropertySession } from "@/lib/warranty-auth";

export async function POST() {
  endPropertySession();
  return redirectTo("/legacy-warranty");
}
