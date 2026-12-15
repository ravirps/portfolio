export type Field = { type: "text" | "switch"; label: string };
export function parse(json: string): Field[] {
  const fields = JSON.parse(json);
  if (
    !Array.isArray(fields) ||
    !fields.length ||
    fields.length > 12 ||
    fields.some(
      (f) =>
        !f ||
        !["text", "switch"].includes(f.type) ||
        typeof f.label !== "string" ||
        !f.label.trim(),
    )
  )
    throw Error("Use 1–12 fields with a label and type text or switch.");
  return fields;
}
export const assets = Array.from({ length: 1000 }, (_, i) => ({
  asset: "UT-" + (1001 + i),
  district: ["North", "East", "South", "West"][i % 4],
  risk: ((i * 47) % 100) + 1,
  lat: 12.91 + ((i * 173) % 997) / 8000,
  lng: 77.51 + ((i * 311) % 991) / 6000,
}));
export function filter(min: number) {
  return assets.filter((x) => x.risk >= min);
}
