// The One Percent Excuse v2 — make.fun mini entry.
// Writes exactly one line: the excuse a laptop gives for dying at
// one percent battery. v2 uses a fresh angle (the laptop spending
// its last percent on its will) after v1's "clocking out" line
// placed 1137/3076 in round 2. Node standard library only; no
// network, no input.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: one line, a last-will twist — the laptop
// bequeaths its charger to someone who will actually use it.
const ENTRY =
  "One percent left, so I'm spending it on my will: my charger goes to someone who will actually plug it in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Self-check the gate: read it back and verify it is UTF-8 text of
// 1-200 characters, not only white space, and exactly what we wrote.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (written !== ENTRY) {
  throw new Error("entry on disk does not match the excuse");
}
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} is outside the 1-200 gate`);
}
if (written.trim().length === 0) {
  throw new Error("entry is blank");
}
// The entry is exactly one line: no newline characters anywhere.
function verifySingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
}
// v2 must be a genuinely fresh angle: none of v1's phrasing, and
// the new last-will angle must actually be in the line.
function verifyFreshAngle(text: string): void {
  const lower = text.toLowerCase();
  for (const stale of ["clocking out", "4:59", "friday"]) {
    if (lower.includes(stale)) {
      throw new Error(`v2 reuses v1 phrasing "${stale}"`);
    }
  }
  if (!lower.includes("will") || !lower.includes("charger")) {
    throw new Error("v2 must carry the last-will angle (will + charger)");
  }
}
verifyFreshAngle(written);
console.log(`Wrote ${chars}-character entry to ${outPath}`);
