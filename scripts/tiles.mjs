import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import geojsonvt from "geojson-vt";
import vtpbf from "vt-pbf";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import assert from "node:assert/strict";

const out = "apps/web/public/tiles/inspection-v1";
rmSync(out, { recursive: true, force: true });
const [west, south, east, north] = [77.49, 12.89, 77.69, 13.05];
const routes = [],
  segments = [],
  jobs = [],
  zones = [];
let seed = 421;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function add(list, type, coordinates, properties = {}) {
  list.push({
    type: "Feature",
    id: list.length + 1,
    geometry: { type, coordinates },
    properties,
  });
}
for (let i = 0; i < 12; i++) {
  const x = west + (i % 4) * 0.05,
    y = south + (Math.floor(i / 4) * 0.16) / 3,
    h = 0.16 / 3;
  add(
    zones,
    "Polygon",
    [
      [
        [x, y],
        [x + 0.05, y],
        [x + 0.05, y + h],
        [x, y + h],
        [x, y],
      ],
    ],
    { zone: i + 1 },
  );
}
// Each synthetic feeder follows a meandering corridor. Overview tiles keep
// whole corridors, while street-scale tiles contain individual segments.
for (let i = 0; i < 300; i++) {
  const horizontal = i % 3 !== 0;
  const offset = 0.045 + 0.91 * random(),
    phase = 6 * random();
  const path = [];
  for (let j = 0; j <= 500; j++) {
    const t = j / 500;
    const v =
      offset +
      0.021 * Math.sin(9 * t + phase) +
      0.012 * Math.sin(22 * t + phase) +
      0.001 * random();
    const xy = [
      west + 0.2 * (horizontal ? t : v),
      south + 0.16 * (horizontal ? v : t),
    ];
    if (j) add(segments, "LineString", [path[j - 1], xy], { route: i + 1 });
    path.push(xy);
  }
  if (i % 12 === 0) add(routes, "LineString", path, { route: i + 1 });
}
for (let i = 0; i < 70000; i++) {
  const [x, y] =
    segments[Math.floor(random() * segments.length)].geometry.coordinates[0];
  add(
    jobs,
    "Point",
    [x + 0.00035 * (random() - 0.5), y + 0.00035 * (random() - 0.5)],
    { risk: 1 + Math.floor(random() * 100) },
  );
}
function index(features) {
  return new geojsonvt(
    { type: "FeatureCollection", features },
    {
      maxZoom: 14,
      indexMaxZoom: 13,
      indexMaxPoints: 10000,
      tolerance: 0,
      buffer: 32,
    },
  );
}
const areas = index(zones),
  overview = index(routes),
  lines = index(segments),
  points = index(jobs);
const ids = { segments: new Set(), locations: new Set() };
let count = 0,
  bytes = 0;
for (let z = 7; z <= 14; z++) {
  const tx = (x) => Math.floor(((x + 180) / 360) * 2 ** z);
  const ty = (y) =>
    Math.floor(
      ((1 - Math.asinh(Math.tan((y * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z,
    );
  for (let x = tx(west); x <= tx(east); x++) {
    mkdirSync(out + "/" + z + "/" + x, { recursive: true });
    for (let y = ty(north); y <= ty(south); y++) {
      const layers = {};
      for (const [key, idx] of Object.entries({
        zones: areas,
        segments: z >= 14 ? lines : overview,
        ...(z >= 13 ? { locations: points } : {}),
      })) {
        const tile = idx.getTile(z, x, y);
        if (tile?.features.length) layers[key] = tile;
      }
      const buf = vtpbf.fromGeojsonVt(layers, { version: 2 });
      const decoded = new VectorTile(new PbfReader(buf));
      if (z === 14)
        for (const key of Object.keys(ids)) {
          const layer = decoded.layers[key];
          if (layer)
            for (let j = 0; j < layer.length; j++)
              ids[key].add(layer.feature(j).id);
        }
      writeFileSync(out + "/" + z + "/" + x + "/" + y + ".pbf", buf);
      count++;
      bytes += buf.length;
    }
  }
}
assert.equal(ids.segments.size, 150000);
assert.equal(ids.locations.size, 70000);
console.log(
  count,
  "tiles,",
  bytes,
  "bytes,",
  ids.segments.size,
  "segments,",
  ids.locations.size,
  "locations",
);
