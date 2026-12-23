import { prisma } from "@/lib/prisma";
import { tryDb, UNAVAILABLE_MESSAGE } from "@/lib/warranty";
import { getSessionPropertyId, isAdmin } from "@/lib/warranty-auth";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const admin = isAdmin();
  const propertyId = getSessionPropertyId();
  if (!admin && !propertyId) return new Response("Sign in required", { status: 401 });

  const found = await tryDb(() =>
    prisma.warrantyClaimPhoto.findFirst({
      where: admin
        ? { id: params.id }
        : { id: params.id, claim: { property: { id: propertyId!, active: true, passwordHash: { not: null } } } },
    })
  );
  if (!found.ok) return new Response(UNAVAILABLE_MESSAGE, { status: 503 });
  // Same answer for "missing" and "not yours".
  if (!found.data) return new Response("Not found", { status: 404 });

  const { data, mimeType, filename } = found.data;
  return new Response(data, {
    headers: {
      "Content-Type": mimeType,
      "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(filename.replace(/[^\w. -]/g, "_"))}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
