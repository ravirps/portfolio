import React, { useState } from "react";
import { MultiSelect, Range, Toggle, Confirm, Button } from "./index";
import "./workspace.css";
export default { title: "Ravi UI/Inspection workspace" };
const districts = ["North", "East", "South", "West"];
const rows = Array.from({ length: 12 }, (_, i) => ({
  id: "UT-" + (1001 + i),
  district: districts[i % 4],
  score: 98 - i * 6,
  assigned: i % 3 === 1,
}));
export function PlanInspections() {
  const [areas, select] = useState<string[]>([]),
    [risk, setRisk] = useState(50),
    [open, only] = useState(true),
    [assigned, save] = useState(
      rows.filter((x) => x.assigned).map((x) => x.id),
    ),
    [message, notify] = useState("");
  const visible = rows.filter(
    (x) =>
      (!areas.length || areas.includes(x.district)) &&
      x.score >= risk &&
      (!open || !assigned.includes(x.id)),
  );
  const pending = visible.filter((x) => !assigned.includes(x.id));
  function reset() {
    select([]);
    setRisk(50);
    only(true);
    notify("");
  }
  return (
    <div className="ru-work">
      <div className="ru-eyebrow">Ravi UI &nbsp; / &nbsp; Field operations</div>
      <h1>Inspection queue</h1>
      <p>
        Filter assets by district and risk, then assign the matching inspections
        to a crew. Changes stay in this example.
      </p>
      <div className="ru-filters">
        <MultiSelect
          label="Districts"
          options={districts}
          value={areas}
          onChange={select}
        />
        <Range label="Minimum risk" value={risk} onChange={setRisk} />
        <Toggle label="Unassigned only" value={open} onChange={only} />
      </div>
      <div className="ru-actions">
        <strong>
          {visible.length} of {rows.length} assets
        </strong>
        <Button variant="secondary" onClick={reset}>
          Reset filters
        </Button>
      </div>
      <table>
        <thead>
          <tr>
            {["Asset", "District", "Risk", "Status"].map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((x) => (
            <tr key={x.id}>
              <td>{x.id}</td>
              <td>{x.district}</td>
              <td>
                <b
                  style={{
                    color: x.score >= 80 ? "var(--ru-accent)" : "inherit",
                  }}
                >
                  {x.score}
                </b>
              </td>
              <td>{assigned.includes(x.id) ? "Assigned" : "Open"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!visible.length && (
        <p>No assets match. Lower the risk threshold or reset the filters.</p>
      )}
      <div className="ru-actions">
        <div role="status">{message}</div>
        {pending.length ? (
          <Confirm
            trigger={"Assign to crew · " + pending.length}
            title="Assign to Crew A?"
            description={
              "Review the asset IDs before assigning: " +
              pending.map((x) => x.id).join(", ")
            }
            onConfirm={() => {
              save([...assigned, ...pending.map((x) => x.id)]);
              notify("Assigned " + pending.length + " to Crew A.");
            }}
          />
        ) : (
          <Button disabled>No open inspections</Button>
        )}
      </div>
      <details>
        <summary>How the components work together</summary>
        <p>
          MultiSelect, Range and Toggle send changes to the parent. The table
          and confirmation dialog share one filtered set of records. Cancel
          leaves the queue untouched. Confirm updates only open records.
        </p>
        <a href="https://github.com/ravirps/portfolio/tree/interactive-resume/packages/ui">
          Read the source ↗
        </a>
      </details>
    </div>
  );
}
