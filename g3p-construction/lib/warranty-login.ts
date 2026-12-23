import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { normalizeUsername } from "@/lib/warranty";

// Server-only: username lookup for the Legacy Warranty portal.

/** Case-insensitive lookup by username (the loginCode column). */
export async function findPropertyByLogin(
  input: string,
  { db = prisma, exceptId }: { db?: Pick<Prisma.TransactionClient, "warrantyProperty">; exceptId?: string } = {}
) {
  // Also keeps SQL wildcards out of the query; see normalizeUsername.
  const username = normalizeUsername(input);
  if (!username) return null;
  return db.warrantyProperty.findFirst({
    where: {
      loginCode: { equals: username, mode: "insensitive" },
      ...(exceptId ? { id: { not: exceptId } } : {}),
    },
  });
}

export function isUniqueViolation(err: unknown): boolean {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002";
}

/**
 * Login section URL. `activate` opens the activation step and `username` the
 * password step, so the flow also works without JavaScript.
 */
export function loginStepUrl(params: { error?: string; activate?: string; username?: string }): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, value);
  }
  return `/legacy-warranty${query.size ? `?${query}` : ""}#portal-login`;
}
