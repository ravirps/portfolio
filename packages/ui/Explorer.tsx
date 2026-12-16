import React, { useState } from "react";
import { DataTable, InspectionMap } from "./data";
import {
  mapExample,
  tableExample,
  inspections,
  mapSchema,
  tableSchema,
} from "./schemas";
import { z } from "zod";
const schema = z
  .array(z.discriminatedUnion("type", [mapSchema, tableSchema]))
  .min(1)
  .max(4);
export function Explorer({ mode }: { mode: "table" | "map" | "linked" }) {
  const original = JSON.stringify(
    mode === "linked"
      ? [mapExample, tableExample]
      : [mode === "table" ? tableExample : mapExample],
    null,
    2,
  );
  const [raw, set] = useState(original),
    [selected, select] = useState("");
  const [configs, save] = useState(() => schema.parse(JSON.parse(original))),
    [error, warn] = useState("");
  function edit(v: string) {
    set(v);
    try {
      const result = schema.safeParse(JSON.parse(v));
      if (!result.success) {
        const issue = result.error.issues[0];
        throw Error(issue.path.join(".") + " · " + issue.message);
      }
      save(result.data);
      warn("");
    } catch (e) {
      warn((e as Error).message);
    }
  }
  return (
    <div className="geo-story">
      <small>RAVI UI &nbsp; / &nbsp; SERVER-DRIVEN UI</small>
      <h1>
        {
          {
            table: "Inspection table",
            map: "Inspection map",
            linked: "Linked inspections",
          }[mode]
        }
      </h1>
      <p>
        {mode === "table"
          ? "Sort or filter the columns. Change their order or page size in JSON."
          : mode === "map"
            ? "Toggle layers or try Street detail to load vector tiles. The synthetic network contains 150,000 segments and 70,000 work locations."
            : "Select a row to locate its asset, or choose a marker to reveal its row."}
      </p>
      <details open={mode === "table"}>
        <summary>Configuration JSON</summary>
        <textarea
          aria-label="Component JSON"
          spellCheck={false}
          value={raw}
          onChange={(e) => edit(e.target.value)}
        />
        <div className="geo-tools">
          <button
            onClick={() => {
              edit(original);
              select("");
            }}
          >
            Reset JSON
          </button>
          <div role="status">
            {error ? "Last valid preview · " + error : "Valid configuration"}
          </div>
        </div>
      </details>
      {configs.map((config, i) => (
        <div key={i} style={{ marginTop: 20 }}>
          {config.type === "map" ? (
            <InspectionMap
              config={config}
              rows={inspections}
              token={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
              selected={selected}
              onSelect={select}
            />
          ) : (
            <DataTable
              config={config}
              rows={inspections}
              selected={selected}
              onSelect={select}
            />
          )}
        </div>
      ))}
      <pre>Selected asset · {selected || "None"}</pre>
    </div>
  );
}
