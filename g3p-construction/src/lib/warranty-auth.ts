import crypto from "node:crypto";
import { cookies } from "next/headers";

// Server-only: password hashing, signed session cookies, login throttling, and
// one-time credential display for the Legacy Warranty portal.

const PROPERTY_COOKIE = "lw_property";
const ADMIN_COOKIE = "lw_admin";
const SESSION_SECONDS = 12 * 60 * 60;

// ---------- Passwords ----------

const HASH_BYTES = 64;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, HASH_BYTES);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, hashHex] = stored.split("$");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  if (expected.length !== HASH_BYTES) return false;
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), HASH_BYTES);
  return crypto.timingSafeEqual(actual, expected);
}

/** Does the same work as a real check, so unknown codes are not faster to reject. */
export function rejectUnknownLogin(password: string): false {
  crypto.scryptSync(password, "legacy-warranty-unknown", HASH_BYTES);
  return false;
}

// No 0/O, 1/I/L. Bytes outside an even multiple are redrawn to avoid bias.
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const PASSWORD_CHARS = CODE_CHARS + "abcdefghijkmnpqrstuvwxyz";

function randomString(length: number, chars: string): string {
  const limit = 256 - (256 % chars.length);
  let out = "";
  while (out.length < length) {
    const byte = crypto.randomBytes(1)[0];
    if (byte < limit) out += chars[byte % chars.length];
  }
  return out;
}

export const generateLoginCode = () => `LW-${randomString(6, CODE_CHARS)}`;
export const generatePassword = () => randomString(10, PASSWORD_CHARS);

// ---------- Admin password ----------

export function adminLoginEnabled(): boolean {
  return Boolean(process.env.WARRANTY_ADMIN_PASSWORD);
}

export function verifyAdminPassword(password: string): boolean {
  const expected = process.env.WARRANTY_ADMIN_PASSWORD;
  if (!expected) return false;
  const digest = (value: string) => crypto.createHash("sha256").update(value).digest();
  return crypto.timingSafeEqual(digest(password), digest(expected));
}

// ---------- Sessions ----------

type Session = { role: "property"; propertyId: string; exp: number } | { role: "admin"; exp: number };

/** Null when nothing is configured. There is deliberately no built-in fallback. */
function signingKey(): string | Buffer | null {
  if (process.env.WARRANTY_SESSION_SECRET) return process.env.WARRANTY_SESSION_SECRET;
  const adminPassword = process.env.WARRANTY_ADMIN_PASSWORD;
  if (!adminPassword) return null;
  return crypto.createHmac("sha256", adminPassword).update("g3p-legacy-warranty-session-v1").digest();
}

export function sessionsConfigured(): boolean {
  return signingKey() !== null;
}

function sign(body: string, key: string | Buffer): Buffer {
  return crypto.createHmac("sha256", key).update(body).digest();
}

function setSession(name: string, session: Session) {
  const key = signingKey();
  if (!key) throw new Error("Legacy Warranty sessions are not configured");
  const body = Buffer.from(JSON.stringify(session)).toString("base64url");
  cookies().set(name, `${body}.${sign(body, key).toString("base64url")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

function readSession(name: string): Session | null {
  const key = signingKey();
  const [body, signature, extra] = (cookies().get(name)?.value ?? "").split(".");
  if (!key || !body || !signature || extra !== undefined) return null;

  const expected = sign(body, key);
  const actual = Buffer.from(signature, "base64url");
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;

  try {
    const session = JSON.parse(Buffer.from(body, "base64url").toString()) as Session;
    return typeof session.exp === "number" && session.exp > Date.now() / 1000 ? session : null;
  } catch {
    return null;
  }
}

const expiry = () => Math.floor(Date.now() / 1000) + SESSION_SECONDS;

export function startPropertySession(propertyId: string) {
  setSession(PROPERTY_COOKIE, { role: "property", propertyId, exp: expiry() });
}

export function startAdminSession() {
  setSession(ADMIN_COOKIE, { role: "admin", exp: expiry() });
}

/** Callers must still check that the property exists and is active. */
export function getSessionPropertyId(): string | null {
  const session = readSession(PROPERTY_COOKIE);
  return session?.role === "property" && session.propertyId ? session.propertyId : null;
}

export function isAdmin(): boolean {
  return readSession(ADMIN_COOKIE)?.role === "admin";
}

export const endPropertySession = () => cookies().delete(PROPERTY_COOKIE);
export const endAdminSession = () => cookies().delete(ADMIN_COOKIE);

// ---------- In-memory state ----------
// Lives on globalThis because Next bundles pages and route handlers separately,
// so module-level variables are not shared between them. Per server instance.

export type OneTimeCredentials = { address: string; loginCode: string; password: string };

type Store = {
  failures: Map<string, { count: number; resetAt: number }>;
  credentials: Map<string, { value: OneTimeCredentials; expiresAt: number }>;
};

const globalStore = globalThis as unknown as { legacyWarrantyStore?: Store };

function store(): Store {
  return (globalStore.legacyWarrantyStore ??= { failures: new Map(), credentials: new Map() });
}

const MAX_FAILURES = 8;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;

function throttleKey(scope: "property" | "admin", req: Request): string {
  // The proxy sets X-Real-IP. The left side of X-Forwarded-For is sent by the
  // client and can be forged, so only its last entry is used as a fallback.
  const ip =
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown";
  return `${scope}:${ip}`;
}

export function isThrottled(scope: "property" | "admin", req: Request): boolean {
  const entry = store().failures.get(throttleKey(scope, req));
  return Boolean(entry && entry.resetAt > Date.now() && entry.count >= MAX_FAILURES);
}

export function recordFailure(scope: "property" | "admin", req: Request) {
  const { failures } = store();
  const now = Date.now();
  failures.forEach((entry, key) => {
    if (entry.resetAt <= now) failures.delete(key);
  });
  const key = throttleKey(scope, req);
  const entry = failures.get(key) ?? { count: 0, resetAt: now + FAILURE_WINDOW_MS };
  entry.count += 1;
  failures.set(key, entry);
}

export function clearFailures(scope: "property" | "admin", req: Request) {
  store().failures.delete(throttleKey(scope, req));
}

/**
 * Holds new credentials for a single page view. Only a random token goes in the
 * URL, so the password never reaches browser history or access logs.
 */
export function stashCredentials(value: OneTimeCredentials): string {
  const { credentials } = store();
  const now = Date.now();
  credentials.forEach((entry, key) => {
    if (entry.expiresAt <= now) credentials.delete(key);
  });
  const token = crypto.randomBytes(16).toString("hex");
  credentials.set(token, { value, expiresAt: now + 5 * 60 * 1000 });
  return token;
}

export function takeCredentials(token: string): OneTimeCredentials | null {
  const { credentials } = store();
  const entry = credentials.get(token);
  credentials.delete(token);
  return entry && entry.expiresAt > Date.now() ? entry.value : null;
}
