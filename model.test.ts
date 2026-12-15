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
