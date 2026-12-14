import { resolve } from "node:path";

// A file that registers no tests can still pass as a synthetic file-level test.
// Only real test files emit their own summary with process isolation enabled.
export default async function* checkTests(events) {
  const missing = new Set(process.argv.slice(1).map((file) => resolve(file)));
  let passed = 0;
  for await (const { type, data } of events) {
    if (type !== "test:summary" || !data.file || !(data.counts.passed > 0)) {
      continue;
    }
    missing.delete(resolve(data.file));
    passed += data.counts.passed;
  }
  if (!passed || missing.size) {
    process.exitCode = 1;
    yield `No executed tests in ${[...missing].join(", ") || "this suite"}\n`;
  }
}
