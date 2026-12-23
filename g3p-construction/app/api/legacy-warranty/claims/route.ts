import { prisma } from "@/lib/prisma";
import {
  MAX_PHOTOS,
  MAX_PHOTO_BYTES,
  parseDateInput,
  readForm,
  redirectTo,
  text,
  today,
  tryDb,
  warrantyTerm,
} from "@/lib/warranty";
import { getSessionPropertyId } from "@/lib/warranty-auth";
import { sendWarrantyClaimNotification } from "@/lib/warranty-email";

// All photos at full size, plus room for the text fields.
const MAX_BODY_BYTES = MAX_PHOTOS * MAX_PHOTO_BYTES + 1024 * 1024;

const fail = (code: string) => redirectTo(`/legacy-warranty/portal?error=${code}#submit-claim`);
const signIn = () => redirectTo("/legacy-warranty?error=session#portal-login");

/** Identifies the image from its contents; the browser's claimed type is not trusted. */
function sniffImage(data: Uint8Array): string | null {
  const ascii = (start: number, end: number) => String.fromCharCode(...data.subarray(start, end));
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "image/jpeg";
  if (data[0] === 0x89 && ascii(1, 8) === "PNG\r\n\x1a\n") return "image/png";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (
    ascii(4, 8) === "ftyp" &&
    ["heic", "heix", "heim", "heis", "hevc", "hevx", "mif1", "msf1"].includes(ascii(8, 12))
  ) {
    return "image/heic";
  }
  return null;
}

export async function POST(req: Request) {
  const propertyId = getSessionPropertyId();
  if (!propertyId) return signIn();

  const found = await tryDb(() => prisma.warrantyProperty.findUnique({ where: { id: propertyId } }));
  if (!found.ok) return fail("unavailable");
  // No password means activation was reset, which also ends open sessions.
  if (!found.data?.active || !found.data.passwordHash) return signIn();
  if (warrantyTerm(found.data.closeOfEscrow).state !== "active") return fail("claim_closed");

  // Turn away oversized uploads before reading them into memory. Each file is
  // still checked below, in case a proxy dropped this header.
  if (Number(req.headers.get("content-length")) > MAX_BODY_BYTES) return fail("claim_photo_size");

  const form = await readForm(req);
  if (!form) return fail("claim_fields");

  const title = text(form, "title", 150);
  const description = text(form, "description", 4000);
  const dateDiscovered = parseDateInput(text(form, "dateDiscovered", 10));
  if (!title || !description || !dateDiscovered || dateDiscovered > today()) return fail("claim_fields");
  if (form.get("achosaChecked") !== "yes") return fail("claim_achosa");
  if (form.get("noticeAcknowledged") !== "yes") return fail("claim_notice");

  // An empty file input still submits one zero-byte file.
  const files = form.getAll("photos").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (files.length > MAX_PHOTOS) return fail("claim_photo_count");
  if (files.some((file) => file.size > MAX_PHOTO_BYTES)) return fail("claim_photo_size");

  const photos: { filename: string; mimeType: string; size: number; data: Uint8Array<ArrayBuffer> }[] = [];
  for (const file of files) {
    const data = new Uint8Array(await file.arrayBuffer());
    const mimeType = sniffImage(data);
    if (!mimeType) return fail("claim_photo_type");
    photos.push({ filename: file.name.slice(0, 200) || "photo", mimeType, size: data.length, data });
  }

  const category = text(form, "category", 60) || null;
  const location = text(form, "location", 120) || null;

  const saved = await tryDb(() =>
    prisma.warrantyClaim.create({
      data: {
        propertyId,
        title,
        description,
        category,
        location,
        dateDiscovered,
        achosaChecked: true,
        noticeAcknowledged: true,
        photos: { create: photos },
      },
      select: { id: true },
    })
  );
  if (!saved.ok) return fail("unavailable");

  // The claim is already saved, so an email problem must not fail the submission.
  try {
    const { address, loginCode, buyerName, buyerEmail, buyerPhone } = found.data;
    await sendWarrantyClaimNotification({
      property: { address, loginCode, buyerName, buyerEmail, buyerPhone },
      claim: { id: saved.data.id, title, category, location, dateDiscovered, description },
      photoCount: photos.length,
    });
  } catch (err) {
    console.error("[legacy-warranty] claim notification error:", err);
  }

  return redirectTo("/legacy-warranty/portal?success=claim_submitted#claims");
}
