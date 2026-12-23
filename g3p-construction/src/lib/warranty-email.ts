import nodemailer from "nodemailer";
import { formatDate } from "@/lib/warranty";

// Server-only: emails the team when a buyer submits a Legacy Warranty claim.

const ADMIN_URL = "https://www.g3pconstruction.com/legacy-warranty/admin";
const DEFAULT_RECIPIENTS =
  "ashton@galindogroupre.com,josh@galindogroupre.com,daniel@galindogroupre.com,gio@g3pconstruction.com";

type ClaimNotification = {
  property: {
    address: string;
    loginCode: string;
    buyerName: string;
    buyerEmail: string | null;
    buyerPhone: string | null;
  };
  claim: {
    id: string;
    title: string;
    category: string | null;
    location: string | null;
    dateDiscovered: Date;
    description: string;
  };
  photoCount: number;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildBodies({ property, claim, photoCount }: ClaimNotification): { text: string; html: string } {
  const rows: [string, string][] = [
    ["Property", property.address],
    ["Login code", property.loginCode],
    ["Buyer", property.buyerName],
  ];
  if (property.buyerEmail) rows.push(["Buyer email", property.buyerEmail]);
  if (property.buyerPhone) rows.push(["Buyer phone", property.buyerPhone]);
  rows.push(
    ["Claim", claim.title],
    ["Category", claim.category || "Not specified"],
    ["Location", claim.location || "Not specified"],
    ["Date discovered", formatDate(claim.dateDiscovered)],
    ["Photos", String(photoCount)],
    ["Claim ID", claim.id]
  );

  const text = [
    "New Legacy Warranty claim",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Description:",
    claim.description,
    "",
    `Review this claim: ${ADMIN_URL}`,
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 16px 8px 0;border-bottom:1px solid #e5e7eb;color:#6b7280;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5e7eb;color:#111827;font-weight:600;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;">
    <div style="max-width:600px;margin:0 auto;padding:24px;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;">
      <h1 style="margin:0 0 16px;font-size:20px;color:#111827;">New Legacy Warranty claim</h1>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}
      </table>
      <h2 style="margin:24px 0 8px;font-size:16px;color:#111827;">Description</h2>
      <p style="margin:0 0 24px;color:#111827;">${escapeHtml(claim.description).replace(/\r\n|\r|\n/g, "<br>")}</p>
      <a href="${ADMIN_URL}" style="display:inline-block;padding:12px 20px;background:#111827;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:600;">Review this claim</a>
      <p style="margin:16px 0 0;font-size:12px;color:#6b7280;">${ADMIN_URL}</p>
    </div>
  </body>
</html>`;

  return { text, html };
}

/** Never throws: a failed or unconfigured email must not affect the claim itself. */
export async function sendWarrantyClaimNotification(notification: ClaimNotification): Promise<void> {
  try {
    const pass = process.env.SMTP_PASS?.trim();
    if (!pass) {
      console.warn("[warranty-email] SMTP_PASS not set — skipping claim notification email");
      return;
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT) || 465;
    const user = process.env.SMTP_USER || "construction@galindogroupre.com";
    const to = (process.env.WARRANTY_NOTIFY_EMAILS || DEFAULT_RECIPIENTS)
      .split(",")
      .map((email) => email.trim())
      .filter(Boolean);

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });

    const { property, claim } = notification;
    await transporter.sendMail({
      from: `"G3P Legacy Warranty" <${user}>`,
      to,
      replyTo: property.buyerEmail || undefined,
      subject: `[Legacy Warranty Claim] ${property.address} — ${claim.title}`,
      ...buildBodies(notification),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[warranty-email] failed to send claim notification: ${message}`);
  }
}
