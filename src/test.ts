import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseTicket } from "./parser";

const cases = [
  ...Array.from({ length: 5 }, (_, i) => ({
    name: `Claude response ${i + 1}`,
    file: `inputs/valid/response_${String(i + 1).padStart(2, "0")}.json`,
    expected: true
  })),
  ...Array.from({ length: 5 }, (_, i) => ({
    name: `Broken input ${i + 1}`,
    file: `inputs/broken/broken_${String(i + 1).padStart(2, "0")}.json`,
    expected: false
  }))
];

const lines = [
  "# Parser Test Log",
  "",
  `Run date: ${new Date().toISOString()}`,
  "",
  "| # | Input | Expected | Actual | Test | Details |",
  "|---:|---|---|---|---|---|"
];
let passed = 0;

for (const [i, test] of cases.entries()) {
  const raw = readFileSync(join(process.cwd(), test.file), "utf8");
  const result = parseTicket(raw);
  const ok = result.success === test.expected;
  if (ok) passed++;

  const actual = result.success ? "ACCEPTED" : "REJECTED";
  const details = result.success
    ? `Valid ticket (${result.data.category}/${result.data.priority})`
    : result.errors.join("; ");

  console.log(`\\n[${ok ? "PASS" : "FAIL"}] ${test.name}`);
  console.log(`File: ${test.file}`);
  console.log(`Parser: ${actual}`);
  console.log(`Details: ${details}`);
  if (result.success) console.log(`Data: ${JSON.stringify(result.data)}`);

  lines.push(`| ${i + 1} | \`${test.file}\` | ${test.expected ? "Accept" : "Reject"} | ${actual} | ${ok ? "PASS" : "FAIL"} | ${details.replaceAll("|", "\\\\|")} |`);
}

lines.push("", `**Summary: ${passed}/${cases.length} test expectations passed.**`, "");
writeFileSync(join(process.cwd(), "results/test_log.md"), lines.join("\\n"), "utf8");
console.log(`\\nFinal result: ${passed}/${cases.length} tests passed.`);
console.log("Detailed log written to results/test_log.md");
if (passed !== cases.length) process.exitCode = 1;
