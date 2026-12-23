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
  } catch (err) {
    console.error("[db-sync] prisma db push failed — starting the site anyway:", err);
  }
}

process.exit(0);
