// Shared rules for the Legacy Warranty portal: money, dates, messages, and
// database error handling. All money math is done in integer cents.

export const LABOR_RATE_DOLLARS = 50;
export const DEFAULT_CREDIT_CAP = "10000.00";
export const WARRANTY_MONTHS = 6;

export const MAX_PHOTOS = 4;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export const CLAIM_STATUSES = ["SUBMITTED", "REVIEWING", "SCHEDULED", "COMPLETED", "DENIED"] as const;
export type ClaimStatus = (typeof CLAIM_STATUSES)[number];
export const STATUS_LABELS: Record<ClaimStatus, string> = {
  SUBMITTED: "Submitted",
  REVIEWING: "Reviewing",
  SCHEDULED: "Scheduled",
  COMPLETED: "Completed",
  DENIED: "Denied",
};

export function isClaimStatus(value: unknown): value is ClaimStatus {
  return CLAIM_STATUSES.includes(value as ClaimStatus);
}

// ---------- Money ----------

type DecimalLike = { toFixed(digits: number): string };

/** Prisma Decimal -> integer hundredths (cents, or hundredths of an hour). */
export function toHundredths(value: DecimalLike | null | undefined): number {
  return value ? Number(value.toFixed(2).replace(".", "")) : 0;
}

/** Integer hundredths -> "123.45", the form Prisma accepts for Decimal columns. */
export function fromHundredths(value: number): string {
  return `${Math.floor(value / 100)}.${String(value % 100).padStart(2, "0")}`;
}

/**
 * Parses typed input such as "4", "2.5" or "$1,200.00" to integer hundredths.
 * Blank gives null; anything else that is not a non-negative number with up to
 * two decimals gives undefined.
 */
export function parseHundredths(raw: string, maxWholeDigits: number): number | null | undefined {
  const text = raw.trim().replace(/^\$/, "").replace(/,/g, "");
  if (!text) return null;
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(text);
  if (!match || match[1].replace(/^0+/, "").length > maxWholeDigits) return undefined;
  return Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
}

/** Labor cost in cents. Exact: hundredths of an hour x whole dollars = cents. */
export function laborCents(hourHundredths: number): number {
  return hourHundredths * LABOR_RATE_DOLLARS;
}

export function formatCents(cents: number): string {
  return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export function creditSummary(
  creditCap: DecimalLike,
  claims: { creditDeducted: DecimalLike }[]
): { cap: number; used: number; remaining: number } {
  const cap = toHundredths(creditCap);
  const used = claims.reduce((sum, claim) => sum + toHundredths(claim.creditDeducted), 0);
  return { cap, used, remaining: Math.max(0, cap - used) };
}

// ---------- Dates ----------
// Calendar dates are stored and handled as UTC midnight; "today" is Las Vegas.

const TIME_ZONE = "America/Los_Angeles";
const DAY_MS = 86_400_000;

export function toDateInput(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function parseDateInput(raw: string): Date | null {
  if (!/^20\d\d-\d\d-\d\d$/.test(raw)) return null;
  const date = new Date(`${raw}T00:00:00.000Z`);
  // The round trip rejects dates like February 31.
  return !Number.isNaN(date.getTime()) && toDateInput(date) === raw ? date : null;
}

export function today(): Date {
  const local = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return new Date(`${local}T00:00:00.000Z`);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { timeZone: "UTC", dateStyle: "long" });
}

export function formatTimestamp(date: Date): string {
  return date.toLocaleDateString("en-US", { timeZone: TIME_ZONE, dateStyle: "medium" });
}

/** Adds calendar months, clamping to month end (Aug 31 + 6 months = Feb 28/29). */
export function addMonths(date: Date, months: number): Date {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(date.getUTCDate(), lastDay)));
}

/** The expiration date itself is the last covered day. */
export function warrantyTerm(closeOfEscrow: Date, now: Date = today()) {
  const expires = addMonths(closeOfEscrow, WARRANTY_MONTHS);
  const state: "upcoming" | "active" | "expired" =
    now < closeOfEscrow ? "upcoming" : now > expires ? "expired" : "active";
  const daysRemaining = Math.max(0, Math.round((expires.getTime() - now.getTime()) / DAY_MS));
  return { expires, state, daysRemaining };
}

// ---------- Usernames and contact details ----------

export const USERNAME_MAX = 60;
export const MIN_PASSWORD = 8;

/**
 * Removes all whitespace. Returns "" unless the rest is letters, digits, dots
 * and hyphens. Case-insensitive lookups run as SQL ILIKE, so wildcards such as
 * % and _ must never get through.
 */
export function normalizeUsername(raw: string): string {
  const username = raw.replace(/\s+/g, "");
  return username.length <= USERNAME_MAX && /^[A-Za-z0-9.-]+$/.test(username) ? username : "";
}

/** "3338 Mission Creek Court" -> "GalindoGroup3338"; "" without a house number. */
export function suggestUsername(address: string): string {
  const houseNumber = /^\s*(\d+)/.exec(address)?.[1];
  return houseNumber ? `GalindoGroup${houseNumber}` : "";
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const isPhone = (value: string) => value.replace(/\D/g, "").length >= 7;

/** tel: link for a typed phone number, leaving off any extension. */
export const phoneHref = (phone: string) => `tel:${phone.split(/x|ext/i)[0].replace(/[^\d+]/g, "")}`;

// ---------- Messages ----------
// URLs carry a code, never message text, so a crafted link cannot put words on
// the page.

export const UNAVAILABLE_MESSAGE = "Portal temporarily unavailable — call (702) 339-2150";

const MESSAGES: Record<string, string> = {
  invalid: "That username and password did not match. Please try again.",
  throttled: "Too many failed attempts. Please wait 15 minutes or call (702) 339-2150.",
  not_configured: "Portal not configured yet. Please call (702) 339-2150.",
  unavailable: UNAVAILABLE_MESSAGE,
  username_not_found: "We couldn't find that username. Check your closing packet or call (702) 339-2150.",
  already_activated: "This portal is already activated. Please sign in with your password.",
  activate_email: "Please enter a valid email address.",
  activate_phone: "Please enter a valid phone number with at least 7 digits.",
  password_short: `Passwords must be at least ${MIN_PASSWORD} characters.`,
  password_mismatch: "Those passwords do not match. Please enter the same password twice.",
  session: "Please sign in to continue.",
  admin_invalid: "Incorrect admin password.",
  admin_disabled: "Admin login is disabled. Set WARRANTY_ADMIN_PASSWORD to enable it.",

  claim_fields: "Please complete the title, description, and a valid discovery date that is not in the future.",
  claim_achosa: "Please confirm you have first checked coverage with Achosa and any applicable warranties.",
  claim_notice: "Please confirm the 7-day written notice acknowledgment.",
  claim_photo_count: `Please attach no more than ${MAX_PHOTOS} photos.`,
  claim_photo_size: "Each photo must be 5 MB or smaller.",
  claim_photo_type: "Photos must be JPG, PNG, WEBP, or HEIC files.",
  claim_closed: "New claims cannot be submitted outside the 6-month warranty term.",
  claim_submitted: "Your claim was submitted. You can follow its status below.",

  property_fields: "Please enter an address, buyer name, valid close of escrow date, coverage cap, and (if used) a valid email and phone number.",
  property_cap: "The coverage cap cannot be lower than the coverage already used on this property.",
  username_invalid: `Not saved: usernames can use only letters, numbers, dots, and hyphens, up to ${USERNAME_MAX} characters.`,
  username_taken: "Not saved: that username already belongs to another property. Choose a different one.",
  property_created: "Property created.",
  property_created_pending: "Property created. Give the buyer their username; they set their own password on first login.",
  property_activation_reset: "Activation reset. The buyer sets a new password the next time they enter their username.",
  property_saved: "Property details saved.",
  property_reset: "Password reset.",
  property_deactivated: "Property deactivated. The buyer can no longer sign in.",
  property_reactivated: "Property reactivated.",
  not_found: "That record no longer exists.",
  claim_costs: "Labor hours and materials cost must be positive numbers with up to two decimals.",
  claim_cap: "Not saved: this would push the property's total deductions past its coverage cap. Lower the labor or materials, or raise the cap first.",
  claim_saved: "Claim saved and remaining coverage updated.",
};

export type SearchParams = Record<string, string | string[] | undefined>;

export function param(searchParams: SearchParams, key: string): string {
  const value = searchParams[key];
  return typeof value === "string" ? value : "";
}

export function messageFor(code: string): string | null {
  if (!code) return null;
  return Object.prototype.hasOwnProperty.call(MESSAGES, code) ? MESSAGES[code] : "Something went wrong. Please try again.";
}

// ---------- Request helpers ----------

/**
 * 303 redirect with a relative Location. Behind Railway's proxy, req.url holds
 * the internal host, so an absolute URL built from it would be wrong.
 */
export function redirectTo(path: string): Response {
  return new Response(null, { status: 303, headers: { Location: path } });
}

export async function readForm(req: Request): Promise<FormData | null> {
  try {
    return await req.formData();
  } catch {
    return null;
  }
}

const isJson = (req: Request) => (req.headers.get("content-type") ?? "").includes("application/json");

/** Reads a JSON object or a form post into the same shape. Non-string JSON values are ignored. */
export async function readFields(req: Request): Promise<{ json: boolean; form: FormData | null }> {
  if (!isJson(req)) return { json: false, form: await readForm(req) };
  try {
    const form = new FormData();
    for (const [key, value] of Object.entries(await req.json())) {
      if (typeof value === "string") form.set(key, value);
    }
    return { json: true, form };
  } catch {
    return { json: true, form: null };
  }
}

export function text(form: FormData, key: string, maxLength: number): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/**
 * Runs a database call. A missing DATABASE_URL or any database error is logged
 * and returned as { ok: false } so callers can show the unavailable message.
 * Do not call redirect() or notFound() inside it: they work by throwing.
 */
export async function tryDb<T>(run: () => Promise<T>): Promise<{ ok: true; data: T } | { ok: false }> {
  try {
    return { ok: true, data: await run() };
  } catch (err) {
    console.error("[legacy-warranty] database error:", err);
    return { ok: false };
  }
}
