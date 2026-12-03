import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: one excuse for being late to work, byte-identical on every run.
// Revised: "again" makes it chronic, a non-existent floor sharpens the premise,
// and a stranger's stand-up — endured out of politeness — is the trap.
// No traffic, no alarm, no dog.
const LINE =
  "Sorry I'm late again — the elevator took me to a floor that doesn't exist in this building, and I sat through their entire stand-up out of politeness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
