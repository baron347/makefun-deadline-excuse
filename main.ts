import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest deadline excuse: one line, at most 120 characters.
// Written with no trailing newline so the file holds exactly this line.
const ENTRY =
  "My dog ate the deadline. Not the homework — the actual deadline. He's fine. The project is not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
