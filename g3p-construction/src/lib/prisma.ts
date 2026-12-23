import { PrismaClient } from "@prisma/client";

// Standard Prisma Client over TCP. Works with any Postgres connection string
// (Railway Postgres, Neon, etc.).
//
// NOTE: `prisma generate` must run WITHOUT `--no-engine`. With `--no-engine`,
// Prisma 6.19 refuses the Neon driver adapter and the plain client expects an
// Accelerate URL, so every query fails. The query engine binary is downloaded
// at install/build time.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not set. Add a Postgres connection string as an environment variable before the estimate form or the Legacy Warranty portal can use the database."
    );
  }
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

function getPrismaClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

// Lazy proxy: merely importing `prisma` never reads DATABASE_URL or builds a
// client — the client is only created the first time a property on it is
// actually touched, at request time. This is what lets `next build` import
// API route modules (to collect their metadata) without a database
// configured yet; only a real request at runtime needs DATABASE_URL set.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    return Reflect.get(getPrismaClient() as object, prop, receiver);
  },
});
