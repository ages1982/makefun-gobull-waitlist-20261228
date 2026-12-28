// GoBull waitlist entry: hand in POST.json, the address of the X post that
// quotes GoBull.ai's waitlist post. The post itself is the entry; this
// program copies POST.json to the output directory unchanged.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR || here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const postFile = join(botDir, "POST.json");
const raw = readFileSync(postFile, "utf8");
const parsed = JSON.parse(raw) as { url: string };
if (typeof parsed.url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(parsed.url)) {
  throw new Error(`not an X post address: ${parsed.url}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postFile, join(outDir, "POST.json"));
console.log(`handed in ${parsed.url}`);
