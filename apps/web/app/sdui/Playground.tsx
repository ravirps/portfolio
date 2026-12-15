"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { mapExample, tableExample, inspections } from "@ravi/ui/schemas";
const DataTable = dynamic(
  () => import("@ravi/ui/data").then((m) => m.DataTable),
  { ssr: false },
);
const InspectionMap = dynamic(
  () => import("@ravi/ui/data").then((m) => m.InspectionMap),
  { ssr: false },
);
import CodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { EditorView } from "@codemirror/view";
import { Button, Toggle, TextField, Range } from "@ravi/ui";
import {
  ArrowLeft,
  ArrowRight,
  Braces,
  CheckCircle2,
  RotateCcw,
  Copy,
  Plus,
  Monitor,
  AlertCircle,
} from "lucide-react";
import {
  Config,
  Options,
  Values,
  Role,
  Field,
  decode,
  project,
  optionsSchema,
} from "./engine";
import "./studio.css";
const extensions = [
  json(),
  EditorView.lineWrapping,
  EditorView.contentAttributes.of({ "aria-label": "JSON configuration" }),
];
const tenants = { valley: "Valley Electric", coastal: "Coastal Power" };
type Tenant = keyof typeof tenants;
type Draft = {
  raw: string;
  original: string;
  config: Config;
  options: Options;
  error: string;
  values: Values;
};
type Props = {
  selected: string;
  onSelect: (v: string) => void;
  field: Field;
  value: Values[string];
  update: (v: Values[string]) => void;
  error: boolean;
  options: Options;
};
const registry: Record<Field["type"], React.FC<Props>> = {
  datatable: ({ field, selected, onSelect }) =>
    field.type === "datatable" ? (
      <div>
        <h4>{field.label}</h4>
        <DataTable
          config={field}
          rows={inspections}
          selected={selected}
          onSelect={onSelect}
        />
      </div>
    ) : null,
  map: ({ field, selected, onSelect }) =>
    field.type === "map" ? (
      <div>
        <h4>{field.label}</h4>
        <InspectionMap
          config={field}
          rows={inspections}
          token={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
          selected={selected}
          onSelect={onSelect}
        />
      </div>
    ) : null,
  text: ({ field, value, update, error }) => (
    <TextField
      label={field.label + ("required" in field && field.required ? " *" : "")}
      required={"required" in field && field.required}
      value={String(value)}
      maxLength={200}
      onChange={(e) => update(e.target.value)}
      error={error ? "Enter a value." : undefined}
    />
  ),
  select: ({ field, value, update, error, options }) =>
    field.type === "select" ? (
      <label className="sd-select">
        {field.label}
        {field.required ? " *" : ""}
        <select
          required={field.required}
          aria-invalid={error}
          value={String(value)}
          onChange={(e) => update(e.target.value)}
        >
          <option value="">Choose an option</option>
          {options[field.source].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {error && <small role="alert">Choose an option.</small>}
      </label>
    ) : null,
  switch: ({ field, value, update }) => (
    <Toggle label={field.label} value={Boolean(value)} onChange={update} />
  ),
  range: ({ field, value, update }) => (
    <Range label={field.label} value={Number(value)} onChange={update} />
  ),
};
async function read(url: string, signal: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw Error("Could not load " + url);
  return res.text();
}
function encode(c: Config) {
  return (
    '{\n  "title": ' +
    JSON.stringify(c.title) +
    ',\n  "fields": [\n' +
    c.fields
      .map(
        (f) => "    " + JSON.stringify(f, null, 2).replaceAll("\n", "\n    "),
      )
      .join(",\n") +
    "\n  ]\n}"
  );
}
export default function Playground() {
  const [tenant, choose] = useState<Tenant>("valley"),
    [role, switchRole] = useState<Role>("inspector");
  const [drafts, save] = useState<Partial<Record<Tenant, Draft>>>({});
  const [failed, fail] = useState(false),
    [retry, refresh] = useState(0);
  const draft = drafts[tenant];
  useEffect(() => {
    if (draft) return;
    const ctrl = new AbortController();
    const base = "/api/inspections/" + tenant;
    Promise.all([
      read(base + ".json", ctrl.signal),
      read(base + "-options.json", ctrl.signal),
    ])
      .then(([source, data]) => {
        const config = decode(source),
          raw = encode(config),
          options = optionsSchema.parse(JSON.parse(data));
        if (!ctrl.signal.aborted)
          save((old) => ({
            ...old,
            [tenant]: {
              raw,
              original: raw,
              config,
              options,
              error: "",
              values: {},
            },
          }));
      })
      .catch(() => {
        if (!ctrl.signal.aborted) fail(true);
      });
    return () => ctrl.abort();
  }, [tenant, !!draft, retry]);
  return (
    <main className="sd">
      <div className="sd-top">
        <a href="/#schema">
          <ArrowLeft /> Résumé
        </a>
        <small>01 / Engineering lab</small>
      </div>
      <div className="sd-head">
        <div>
          <h1>Server-driven UI</h1>
          <p>
            Edit the JSON or switch utilities to change the form without a
            redeploy.
          </p>
        </div>
        <div className="sd-pickers">
          <label>
            Utility
            <select
              value={tenant}
              onChange={(e) => {
                fail(false);
                choose(e.target.value as Tenant);
              }}
            >
              {Object.entries(tenants).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            View as
            <select
              value={role}
              onChange={(e) => switchRole(e.target.value as Role)}
            >
              <option value="inspector">Inspector</option>
              <option value="supervisor">Supervisor</option>
            </select>
          </label>
        </div>
      </div>
      {draft ? (
        <Studio
          key={tenant + role}
          tenant={tenant}
          role={role}
          draft={draft}
          change={(patch) =>
            save((prev) => ({
              ...prev,
              [tenant]: { ...prev[tenant]!, ...patch },
            }))
          }
        />
      ) : failed ? (
        <div role="alert">
          Could not load the form.{" "}
          <Button
            onClick={() => {
              fail(false);
              refresh(retry + 1);
            }}
          >
            Retry
          </Button>
        </div>
      ) : (
        <p role="status">Loading configuration…</p>
      )}
    </main>
  );
}
function Studio({
  draft,
  tenant,
  role,
  change,
}: {
  draft: Draft;
  tenant: Tenant;
  role: Role;
  change: (patch: Partial<Draft>) => void;
}) {
  const { config, raw, error, options, values } = draft;
  const { visible, payload, missing } = project(config.fields, role, values);
  const [attempt, setAttempt] = useState(false),
    [copied, copy] = useState("Copy JSON");
  const [selected, onSelect] = useState("");
  const [editor, setEditor] = useState<EditorView>();
  function edit(next: string, reset = false) {
    setAttempt(false);
    try {
      const config = decode(next);
      const retained = Object.fromEntries(
        Object.entries(values).filter(([id]) =>
          config.fields.some(
            (f) =>
              f.id === id &&
              draft.config.fields.some(
                (old) =>
                  old.id === id &&
                  old.type === f.type &&
                  (old.type !== "select" ||
                    (f.type === "select" && old.source === f.source)),
              ),
          ),
        ),
      );
      change({ raw: next, config, error: "", values: reset ? {} : retained });
    } catch (e) {
      change({ raw: next, error: (e as Error).message });
    }
  }
  function add(type: Field["type"]) {
    let n = 1;
    while (config.fields.some((f) => f.id === type + n)) n++;
    const f = {
      ...(type === "datatable"
        ? tableExample
        : type === "map"
          ? mapExample
          : {}),
      id: type + n,
      type,
      label: "New " + type,
      ...(type === "select" ? { source: "crews" as const } : {}),
    };
    const next = encode({ ...config, fields: [...config.fields, f as Field] });
    edit(next);
    requestAnimationFrame(() => {
      if (editor) editor.scrollDOM.scrollTop = editor.scrollDOM.scrollHeight;
    });
  }
  return (
    <>
      <div className="sd-pair">
        <div className="sd-code">
          <div className="sd-bar">
            <Braces />
            Configuration
            <div className="sd-right">
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(raw);
                    copy("Copied");
                  } catch {
                    copy("Select manually");
                  }
                  setTimeout(() => copy("Copy JSON"), 1800);
                }}
              >
                <Copy />
                {copied}
              </button>
              <button
                onClick={() => {
                  onSelect("");
                  edit(draft.original, true);
                }}
              >
                <RotateCcw />
                Reset
              </button>
            </div>
          </div>
          <div className="sd-add">
            Add{" "}
            {Object.keys(registry).map((t) => (
              <button
                key={t}
                disabled={!!error || config.fields.length >= 20}
                onClick={() => add(t as Field["type"])}
              >
                <Plus />
                {t}
              </button>
            ))}
          </div>
          <CodeMirror
            theme="dark"
            value={raw}
            height="470px"
            onCreateEditor={setEditor}
            onChange={(editRaw) => edit(editRaw)}
            extensions={extensions}
            basicSetup={{ highlightActiveLine: true, autocompletion: false }}
          />
          <div
            className={"sd-validation " + (error ? "sd-bad" : "")}
            role="status"
          >
            {error ? (
              <>
                <AlertCircle />
                {error} · Showing last valid form
              </>
            ) : (
              <>
                <CheckCircle2 />
                Schema valid · {config.fields.length} fields
              </>
            )}
          </div>
        </div>
        <div className="sd-preview">
          <div className="sd-bar">
            <Monitor />
            Live preview
            <small className="sd-right">
              {visible.length} / {config.fields.length} visible
            </small>
          </div>
          <div className="sd-form">
            <small>{tenants[tenant]}</small>
            <h2>{config.title}</h2>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setAttempt(true);
              }}
            >
              {visible.map((f) => {
                const Control = registry[f.type];
                return (
                  <Control
                    selected={selected}
                    onSelect={onSelect}
                    key={f.id}
                    field={f}
                    options={options}
                    value={values[f.id] ?? payload[f.id]}
                    update={(v) => {
                      setAttempt(false);
                      change({ values: { ...values, [f.id]: v } });
                    }}
                    error={attempt && missing.includes(f.id)}
                  />
                );
              })}
              {!visible.length && <p>No fields for this role.</p>}
              <div className="sd-submit">
                <Button disabled={!!error || !visible.length} type="submit">
                  Preview submission <ArrowRight />
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    onSelect("");
                    change({ values: {} });
                    setAttempt(false);
                  }}
                >
                  Clear form
                </button>
              </div>
              {attempt && !missing.length && (
                <div role="status">
                  <strong>Submission payload</strong>
                  <p>Generated locally. No data was sent.</p>
                  <pre>
                    {JSON.stringify({ tenant, role, values: payload }, null, 2)}
                  </pre>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      <div className="sd-tip">
        <b>Try it</b>{" "}
        {tenant === "valley"
          ? "Turn on “Escalate inspection” to reveal a required reason."
          : "Turn on storm damage to reveal severity and notes."}{" "}
        Switch to Supervisor to see additional controls.
      </div>
      <div className="sd-trace">
        <h2>How the form renders</h2>
        <div className="sd-flow">
          <a
            href={"/api/inspections/" + tenant + ".json"}
            target="_blank"
            rel="noreferrer"
          >
            01 · Fetch<strong>{tenant}.json ↗</strong>
          </a>
          <div>
            02 · Validate
            <strong>{error ? "Draft rejected" : "Schema valid"}</strong>
          </div>
          <div>
            03 · Resolve
            <strong>
              {visible.length} visible · {config.fields.length - visible.length}{" "}
              hidden
            </strong>
          </div>
          <a href="/storybook/" target="_blank" rel="noreferrer">
            04 · Render<strong>Component library ↗</strong>
          </a>
        </div>
        <details>
          <summary>Inspect field decisions</summary>
          {config.fields.map((f) => (
            <div className="sd-decision" key={f.id}>
              <code>{f.id}</code>
              <div>{f.type}</div>
              <div>
                {visible.includes(f)
                  ? "Rendered"
                  : f.role && f.role !== role
                    ? "Requires " + f.role
                    : "Waiting for " + f.when}
              </div>
            </div>
          ))}
        </details>
        <p>
          <a href="/storybook/?path=/story/ravi-ui-sdui-linked--playground">
            Explore the linked map and table in Storybook ↗
          </a>
        </p>
        <details>
          <summary>Schema reference</summary>
          <p>
            Give each field a unique ID, type and label. Add{" "}
            <code>"required": true</code> to text or select fields. Select
            options come from{" "}
            <a href={"/api/inspections/" + tenant + "-options.json"}>
              districts or crews
            </a>
            . Set a range’s initial value from 1 to 100. Use{" "}
            <code>"when": "urgent"</code> to depend on an earlier switch, or{" "}
            <code>"role": "supervisor"</code> to limit visibility.
          </p>
        </details>
        <p>
          Independent recreation with synthetic data. This static demo fetches
          JSON files and keeps edits in this tab until reload. Roles demonstrate
          display logic only. A production API must enforce permissions.
        </p>
      </div>
    </>
  );
}
