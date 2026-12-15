"use client";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { Toggle, Panels } from "@ravi/ui";
import { parse, Field } from "./model";
const Grid = dynamic(() => import("./grid"), { ssr: false }),
  Geo = dynamic(() => import("./geo"), { ssr: false });
const initial = JSON.stringify(
  [
    { type: "text", label: "Location" },
    { type: "switch", label: "Urgent" },
  ],
  null,
  2,
);
function SwitchField({ label }: { label: string }) {
  const [v, set] = useState(false);
  return <Toggle label={label} value={v} onChange={set} />;
}
function Form({ json }: { json: string }) {
  let fields: Field[];
  try {
    fields = parse(json);
  } catch (e) {
    return <p role="alert">{String(e)}</p>;
  }
  return (
    <fieldset>
      <legend>Inspection form</legend>
      {fields.map(({ type, label }, i) =>
        type === "text" ? (
          <label key={i}>
            {label}
            <input />
          </label>
        ) : (
          <SwitchField key={i} label={label} />
        ),
      )}
    </fieldset>
  );
}
function Schema() {
  const [json, set] = useState(initial);
  return (
    <>
      <textarea
        aria-label="Schema"
        rows={11}
        value={json}
        onChange={(e) => set(e.target.value)}
      />
      <button onClick={() => set(initial)}>Reset JSON</button>
      <Form json={json} />
    </>
  );
}
function Tenants() {
  const [i, set] = useState(0),
    [options, change] = useState([true, false]);
  return (
    <>
      <div className="tools">
        <select aria-label="Utility" onChange={(e) => set(+e.target.value)}>
          <option value="0">Valley Electric</option>
          <option value="1">Coastal Power</option>
        </select>
        <Toggle
          label="Allow escalation"
          value={options[i]}
          onChange={(v) => change(options.map((x, j) => (j === i ? v : x)))}
        />
      </div>
      <Form
        key={i}
        json={JSON.stringify([
          { type: "text", label: i ? "Circuit ID" : "Pole ID" },
          ...(options[i]
            ? [{ type: "switch", label: "Dispatch supervisor" }]
            : []),
        ])}
      />
    </>
  );
}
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
function Trace() {
  const [cache, save] = useState<number[]>([]),
    [log, write] = useState<string[]>([]),
    [busy, set] = useState(false);
  async function select(id: number) {
    const trace = ["UI selected asset " + id, "Workflow checked query cache"];
    if (cache.includes(id)) {
      write([...trace, "Cache hit", "Rendered asset " + id]);
      return;
    }
    set(true);
    write([...trace, "Fetching…"]);
    await new Promise((resolve) => setTimeout(resolve, 550));
    save([...cache, id]);
    write([
      ...trace,
      "Cache miss → simulated API response",
      "Saved to cache",
      "Rendered asset " + id,
    ]);
    set(false);
  }
  return (
    <>
      <div className="tools">
        {[1001, 1002].map((id) => (
          <button key={id} disabled={busy} onClick={() => select(id)}>
            Asset {id}
          </button>
        ))}
        <button
          disabled={busy}
          onClick={() => {
            save([]);
            write([]);
          }}
        >
          Clear cache
        </button>
      </div>
      Cached IDs · {cache.join(", ") || "none"}
      <ol aria-live="polite">
        {log.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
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
      <b>{data.coverage}% line coverage · model.ts only</b>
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
    case "schema":
      return <Schema />;
    case "tenants":
      return <Tenants />;
    case "map":
      return <Geo />;
    case "grid":
      return <Grid />;
    case "performance":
      return <Bench />;
    case "state":
      return <Trace />;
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
