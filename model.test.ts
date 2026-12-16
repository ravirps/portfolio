import { test, expect } from "vitest";
import { parse, filter } from "./apps/web/app/model";
test("accepts supported controls", () =>
  expect(
    parse('[{"type":"text","label":"ID"},{"type":"switch","label":"Due"}]'),
  ).toHaveLength(2));
test.each([
  "null",
  "[]",
  "[null]",
  '[{"type":"script","label":"ID"}]',
  '[{"type":"text","label":" "}]',
  '[{"type":"switch"}]',
  "{",
])("rejects invalid config %s", (v) => expect(() => parse(v)).toThrow());
test("includes threshold boundary", () => expect(filter(100)).toHaveLength(10));
test("shows the entire dataset at minimum risk", () =>
  expect(filter(1)).toHaveLength(1000));
import { decode, project } from "./apps/web/app/sdui/engine";
import valley from "./apps/web/public/api/inspections/valley.json";
import coastal from "./apps/web/public/api/inspections/coastal.json";
const config = decode(JSON.stringify(valley));
test("both published schemas parse", () =>
  expect(decode(JSON.stringify(coastal)).fields).toHaveLength(6));
test("hidden answers stay out of the payload", () => {
  const result = project(config.fields, "inspector", {
    urgent: false,
    reason: "old",
    crew: "Cedar 02",
  });
  expect(result.payload).toEqual({
    asset: "",
    district: "",
    urgent: false,
    risk: 65,
  });
  expect(result.missing).toEqual(["asset", "district"]);
});
test("conditional field becomes required, whitespace is empty", () => {
  const result = project(config.fields, "supervisor", {
    urgent: true,
    reason: "   ",
    crew: "Pine 03",
  });
  expect(result.missing).toContain("reason");
  expect(result.payload.crew).toBe("Pine 03");
});
test.each(["duplicate", "reference", "unknown", "range", "reserved", "extra"])(
  "rejects invalid schema: %s",
  (kind) => {
    const field = {
      ...config.fields[0],
      ...{
        duplicate: { id: "risk" },
        reference: { when: "missing" },
        unknown: { type: "script" },
        range: { type: "range", initial: 111, required: undefined },
        reserved: { id: "constructor" },
        extra: { html: "foo" },
      }[kind],
    };
    expect(() =>
      decode(
        JSON.stringify({
          ...config,
          fields: [field, ...config.fields.slice(1)],
        }),
      ),
    ).toThrow();
  },
);
import { mapExample, tableExample } from "@ravi/ui/schemas";
test("SDUI renders data views without submitting records", () => {
  const config = decode(
    JSON.stringify({
      title: "Review",
      fields: [
        { ...tableExample, id: "records", label: "Assets" },
        {
          ...mapExample,
          id: "location",
          label: "Locations",
          role: "supervisor",
        },
      ],
    }),
  );
  expect(project(config.fields, "supervisor", {}).visible).toHaveLength(2);
  expect(project(config.fields, "inspector", {}).visible).toHaveLength(1);
  expect(project(config.fields, "supervisor", {}).payload).toEqual({});
});
test.each([
  { ...tableExample, columns: ["risk", "risk"] },
  { ...tableExample, pageSize: -1 },
  { ...mapExample, center: [20, 200] },
  { ...mapExample, source: "other" },
])("rejects invalid data view %o", (field) => {
  expect(() =>
    decode(
      JSON.stringify({
        title: "Review",
        fields: [{ ...field, id: "a", label: "Data" }],
      }),
    ),
  ).toThrow();
});
test("map layers accept valid overrides and reject invalid opacity or unknown layers", () => {
  const field = { ...mapExample, id: "map1", label: "Network" };
  const read = (layers: unknown) =>
    decode(
      JSON.stringify({ title: "Overlay", fields: [{ ...field, layers }] }),
    );
  const zones = {
    visible: false,
    color: "#eca348",
    opacity: 0.72,
    minZoom: 11,
  };
  expect(read({ zones }).fields[0]).toMatchObject({ layers: { zones } });
  expect(() => read({ zones: { ...zones, opacity: 1.1 } })).toThrow();
  expect(() => read({ customUrl: zones })).toThrow();
});
