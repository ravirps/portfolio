import fs from "node:fs";
const root = "apps/web/public/";
const read = (file) => JSON.parse(fs.readFileSync(root + file));
const report = read("tests.json");
fs.writeFileSync(
  root + "report.json",
  JSON.stringify({
    tests: report.testResults.flatMap((r) =>
      r.assertionResults.map(({ title, status }) => ({ title, status })),
    ),
    coverage: read("coverage/coverage-summary.json").total.lines.pct,
  }),
);
fs.unlinkSync(root + "tests.json");
fs.unlinkSync(root + "coverage/coverage-summary.json");
