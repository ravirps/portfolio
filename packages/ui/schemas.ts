import { z } from "zod";
export const columns = ["asset", "district", "risk", "status"] as const;
const common = {
  source: z.literal("inspections"),
  minRisk: z.number().int().min(0).max(100).optional(),
};
export const tableSchema = z.strictObject({
  ...common,
  type: z.literal("datatable"),
  columns: z
    .array(z.enum(columns))
    .min(1)
    .max(4)
    .refine((v) => new Set(v).size === v.length, "Duplicate column"),
  pageSize: z.number().int().min(3).max(50),
  search: z.boolean(),
});
const layerStyle = z.strictObject({
  visible: z.boolean(),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, "Use a six-digit hex color"),
  opacity: z.number().min(0).max(1),
  minZoom: z.number().int().min(0).max(18),
});
export const layerDefaults = {
  zones: { visible: true, color: "#198977", opacity: 0.12, minZoom: 7 },
  segments: { visible: true, color: "#6b43ab", opacity: 0.75, minZoom: 7 },
  locations: { visible: true, color: "#ae460e", opacity: 0.85, minZoom: 13 },
  inspections: { visible: true, color: "#25415c", opacity: 1, minZoom: 0 },
};
export type LayerKey = keyof typeof layerDefaults;
const layers = z
  .strictObject({
    zones: layerStyle,
    segments: layerStyle,
    locations: layerStyle,
    inspections: layerStyle,
  })
  .partial();
export const mapSchema = z.strictObject({
  ...common,
  type: z.literal("map"),
  center: z.tuple([z.number().min(-180).max(180), z.number().min(-85).max(85)]),
  zoom: z.number().min(1).max(18),
  cluster: z.boolean(),
  layers: layers.optional(),
  highRisk: z.number().min(1).max(100),
});
export type TableConfig = z.infer<typeof tableSchema>;
export type MapConfig = z.infer<typeof mapSchema>;
export const tableExample: TableConfig = {
  type: "datatable",
  source: "inspections",
  columns: [...columns],
  pageSize: 6,
  search: true,
  minRisk: 0,
};
export const mapExample: MapConfig = {
  type: "map",
  source: "inspections",
  center: [77.59, 12.97],
  zoom: 10,
  cluster: true,
  layers: layerDefaults,
  highRisk: 80,
  minRisk: 0,
};
export const inspections = Array.from({ length: 120 }, (_, i) => ({
  asset: "UT-" + (1001 + i),
  district: ["North", "East", "South", "West"][i % 4],
  status: i % 3 ? "Open" : "Assigned",
  risk: ((i * 47) % 100) + 1,
  lat: 12.91 + ((i * 173) % 997) / 8000,
  lng: 77.51 + ((i * 311) % 991) / 6000,
}));
export type Inspection = (typeof inspections)[number];
