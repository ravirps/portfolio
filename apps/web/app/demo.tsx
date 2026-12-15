"use client";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { Panels } from "@ravi/ui";

const Grid = dynamic(() => import("./grid"), { ssr: false }),
  Geo = dynamic(() => import("./geo"), { ssr: false });
function Bench() {
  const [results, set] = useState<number[]>([]);
  function measure(count: number) {
    const host = document.createElement("div");
    host.style.cssText = "position:absolute;left:-10000px;width:300px";
    document.body.append(host);
    const start = performance.now();
    for (let i = 0; i < count; i++) {
      const row = document.createElement("div");
      row.textContent = "Inspection " + i;
      host.append(row);
    }
    void host.offsetHeight;
    const elapsed = performance.now() - start;
    host.remove();
    return elapsed;
  }
  return (
    <>
      <button onClick={() => set([measure(10000), measure(40)])}>
        Run benchmark
      </button>
      {results.length > 0 && (
        <output>
          <pre>
            Full list · 10,000 rows · {results[0].toFixed(2)} ms
            <br />
            Visible window · 40 rows · {results[1].toFixed(2)} ms
          </pre>
        </output>
      )}
    </>
  );
}
function Report() {
  const [data, set] = useState<{
    coverage: number;
    tests: { title: string; status: string }[];
  }>();
  useEffect(() => {
    fetch("/report.json")
      .then((r) => r.json())
      .then(set);
  }, []);
  return data ? (
    <>
      <b>{data.coverage}% line coverage · model.ts and SDUI engine</b>
      <ul>
        {data.tests.map((t) => (
          <li key={t.title}>
            {t.status} — {t.title}
          </li>
        ))}
      </ul>
    </>
  ) : (
    <p>Loading build report…</p>
  );
}
export default function Demo({ id }: { id: string }) {
  switch (id) {
    case "map":
      return <Geo />;
    case "grid":
      return <Grid />;
    case "performance":
      return <Bench />;

    case "testing":
      return <Report />;
    case "migration":
      return (
        <Panels
          items={{
            Dependencies: (
              <pre>
                React → 17.0.2
                <br />
                react-scripts → 5.0.1
                <br />
                <br />
                Check peer dependency ranges first. Isolate toolchain changes
                from feature work so regressions are easier to trace.
              </pre>
            ),
            Types: (
              <pre>
                {
                  'Before: asset.owner.name\nAfter:  asset.owner?.name ?? "Unassigned"\n\nHandle missing owners in the UI instead of asserting that every record has one.'
                }
              </pre>
            ),
            Regression: (
              <pre>
                {
                  'cy.get("[data-testid=filter]").type("North")\ncy.contains("North").should("be.visible")\n\nExercise critical user paths before rollout. Keep the previous build available for rollback.'
                }
              </pre>
            ),
          }}
        />
      );
    default:
      return (
        <>
          <Panels
            items={{
              Install: <pre>npm ci — install locked dependencies</pre>,
              Build: (
                <pre>
                  npm run build → Vitest coverage → Turbo → Next.js + Storybook
                  → dist/
                </pre>
              ),
              Verify: (
                <pre>
                  node preview.mjs — open the exported routes in Chromium and
                  check interactions
                </pre>
              ),
            }}
          />
          <a href="https://github.com/ravirps/portfolio/actions">
            GitHub Actions history ↗
          </a>
        </>
      );
  }
}
