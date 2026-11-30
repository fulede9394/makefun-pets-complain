// Pets Complain: One Line, One Laugh
// A cat's grievance, in the cat's own voice: the moved water bowl.
import * as fs from "node:fs";
import * as path from "node:path";

const entryConfig = {
  // One tight complaint: specific, petty, unmistakably a cat's day.
  complaint:
    "You moved my water bowl two inches left, so now I drink from the toilet out of principle.",
  minChars: 1,
  maxChars: 140,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Gate mirror: sealed scorer wants 1–140 chars of non-whitespace UTF-8.
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("entry is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(
      `entry is ${text.length} chars, over the ${entryConfig.maxChars} cap`
    );
  }
  if (!/[a-z]/i.test(text)) {
    throw new Error("entry has no letters");
  }
}

function emitEntry(): string {
  validate(entryConfig.complaint);
  const dir = resolveOutputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, entryConfig.fileName);
  fs.writeFileSync(target, entryConfig.complaint, "utf8");
  return target;
}

const writtenTo = emitEntry();
console.log(`wrote ${entryConfig.complaint.length} chars to ${writtenTo}`);
