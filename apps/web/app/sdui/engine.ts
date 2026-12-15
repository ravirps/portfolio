import { tableSchema, mapSchema } from "@ravi/ui/schemas";
import { z } from "zod";
const id = z
  .string()
  .regex(
    /^[a-z][a-zA-Z0-9_]{0,39}$/,
    "Use a letter followed by letters, digits or underscores.",
  )
  .refine((k) => !(k in Object.prototype), "Reserved field ID.");
const label = z.string().trim().min(1).max(90);
const base = {
  id,
  label,
  role: z.enum(["inspector", "supervisor"]).optional(),
  when: id.optional(),
};
const field = z.discriminatedUnion("type", [
  tableSchema.extend(base),
  mapSchema.extend(base),
  z.strictObject({
    ...base,
    type: z.literal("text"),
    required: z.boolean().optional(),
  }),
  z.strictObject({
    ...base,
    type: z.literal("select"),
    source: z.enum(["districts", "crews"]),
    required: z.boolean().optional(),
  }),
  z.strictObject({
    ...base,
    type: z.literal("range"),
    initial: z.number().int().min(1).max(100).optional(),
  }),
  z.strictObject({ ...base, type: z.literal("switch") }),
]);
const schema = z
  .strictObject({ title: label, fields: z.array(field).min(1).max(20) })
  .superRefine(({ fields }, ctx) => {
    const seen = new Map<string, Field>();
    fields.forEach((f, i) => {
      if (seen.has(f.id))
        ctx.addIssue({
          code: "custom",
          path: ["fields", i, "id"],
          message: "Each field needs a unique ID.",
        });
      if (f.when && seen.get(f.when)?.type !== "switch")
        ctx.addIssue({
          code: "custom",
          path: ["fields", i, "when"],
          message: "Reference an earlier switch ID.",
        });
      seen.set(f.id, f);
    });
  });
const list = z.array(label).min(1).max(100);
export const optionsSchema = z.strictObject({ districts: list, crews: list });
export type Options = z.infer<typeof optionsSchema>;
export type Field = z.infer<typeof field>;
export type Config = z.infer<typeof schema>;
export type Role = "inspector" | "supervisor";
export type Values = Record<string, string | number | boolean>;
export function decode(raw: string): Config {
  if (raw.length > 20000)
    throw Error("Configuration exceeds 20,000 characters.");
  const result = schema.safeParse(JSON.parse(raw));
  if (!result.success) {
    const issue = result.error.issues[0];
    throw Error(
      (issue.path.join(".") || "schema") +
        " · " +
        (issue.path.at(-1) === "type"
          ? "Choose text, select, switch, range, datatable or map."
          : issue.message),
    );
  }
  return result.data;
}
export function project(fields: Field[], role: Role, values: Values) {
  const payload: Values = {},
    missing: string[] = [];
  const visible = fields.filter((f) => {
    if ((f.role && f.role !== role) || (f.when && payload[f.when] !== true))
      return false;
    if (f.type === "map" || f.type === "datatable") return true;
    const value =
      values[f.id] ??
      (f.type === "range"
        ? (f.initial ?? 50)
        : f.type === "switch"
          ? false
          : "");
    payload[f.id] = typeof value === "string" ? value.trim() : value;
    if ("required" in f && f.required && !payload[f.id]) missing.push(f.id);
    return true;
  });
  return { visible, payload, missing };
}
