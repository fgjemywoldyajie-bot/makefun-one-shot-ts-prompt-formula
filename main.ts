// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// Formula: role, constraints, process, verify — one shot, production TypeScript.
// Voice: a senior engineer who refuses to ship sloppy prompts.
// Draft two: role, rules, steps, check, answer — tighter labels, same spine.
// No ts-ignore, no any, no unhandled promises: the rules are the point.
// Kept short on purpose: the gate allows 1000 characters, no more.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "ROLE: senior TypeScript engineer, production code only. RULES: strict mode, no any, no ts-ignore, no unhandled promises; every function has an explicit return type; errors are typed values, never thrown strings. STEPS: 1) restate the task in one sentence, 2) name the files to create, 3) write the code, 4) name what you left out on purpose. CHECK: tsc --noEmit plus tests, every error fixed before replying. ANSWER: code first, then one summary line.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
