// GoBull waitlist entry: hand in POST.json, the address of the X post that
// quotes GoBull.ai's waitlist post. The post itself is the entry; this
// program copies POST.json to the output directory unchanged.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The handed-in file name, identical in the bot and output directories.
const postFileName = "POST.json";
const postFile = join(botDir, postFileName);
const parsed = JSON.parse(readFileSync(postFile, "utf8")) as { url: string };
if (typeof parsed.url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(parsed.url)) {
  throw new Error(`not an X post address: ${parsed.url}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postFile, join(outDir, postFileName));
console.log(`handed in ${parsed.url}`);
