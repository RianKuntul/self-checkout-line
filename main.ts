// The Self-Checkout Is Judging You.
// One funny line in the voice of a smug self-checkout machine,
// aimed at the shopper buying twelve yoghurts and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the till scans more than the yoghurts —
// and the shopper's dignity fails to ring up.
const ENTRY =
  "Twelve yoghurts. I scanned your dignity too — it didn't ring up.";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
