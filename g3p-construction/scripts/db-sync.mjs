// Runs before `next start`: brings the database schema up to date.
// It never blocks startup. If the database is missing or unreachable, the
// marketing site still comes up and the warranty portal shows its fallback.
// Never add --accept-data-loss or --force-reset here.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const TIMEOUT_MS = 60_000; // stay inside Railway's 100s healthcheck window

if (!process.env.DATABASE_URL) {
  console.log("[db-sync] DATABASE_URL not set — skipping prisma db push");
} else {
  try {
    const cli = createRequire(import.meta.url).resolve("prisma/build/index.js");
    const result = spawnSync(process.execPath, [cli, "db", "push", "--skip-generate"], {
      stdio: ["ignore", "inherit", "inherit"],
      timeout: TIMEOUT_MS,
    });
    if (result.error) throw result.error;
    if (result.status !== 0) {
      throw new Error(`prisma db push exited with ${result.status ?? result.signal}`);
    }
    console.log("[db-sync] Database schema is up to date");

    // One-time seed: if no warranty properties exist yet, create 3338 Mission
    // Creek as Pending Buyer Activation so the first-login flow can be tested.
    // Never blocks startup.
    let prisma;
    try {
      const { PrismaClient } = await import("@prisma/client");
      prisma = new PrismaClient();
      if ((await prisma.warrantyProperty.count()) === 0) {
        await prisma.warrantyProperty.create({
          data: {
            loginCode: "GalindoGroup3338",
            address: "3338 Mission Creek Court, Las Vegas, NV 89135",
            buyerName: "Nickan John Mashhood",
            closeOfEscrow: new Date("2026-12-21T00:00:00.000Z"),
            creditCap: 10000,
            passwordHash: null,
          },
        });
        console.log("[db-sync] Seeded GalindoGroup3338 (pending buyer activation)");
      }
      const existingTest = await prisma.warrantyProperty.findFirst({
        where: { loginCode: { equals: "GalindoGroup9999", mode: "insensitive" } },
      });
      if (!existingTest) {
        await prisma.warrantyProperty.create({
          data: {
            loginCode: "GalindoGroup9999",
            address: "1234 Test Property Way, Las Vegas, NV 89135",
            buyerName: "Test Buyer",
            closeOfEscrow: new Date("2026-12-23T00:00:00.000Z"),
            creditCap: 10000,
            passwordHash: null,
            notes: "Internal test account for previewing the buyer activation and dashboard flow.",
          },
        });
        console.log("[db-sync] Seeded GalindoGroup9999 test account (pending buyer activation)");
      }
    } catch (err) {
      console.error("[db-sync] Warranty seed check skipped:", err);
    } finally {
      if (prisma) await prisma.$disconnect().catch(() => {});
    }
  } catch (err) {
    console.error("[db-sync] prisma db push failed — starting the site anyway:", err);
  }
}

process.exit(0);
