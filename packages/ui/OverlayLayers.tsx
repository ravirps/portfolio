import React, { useEffect, useState } from "react";
import type { Map as GLMap } from "mapbox-gl";
import { layerDefaults, type LayerKey, type MapConfig } from "./schemas";
const keys = Object.keys(layerDefaults) as LayerKey[];
const names = {
  zones: "Service zones",
  segments: "Network",
  locations: "Work locations",
  inspections: "Inspections",
};
const ids = {
  zones: "zones",
  segments: "segments",
  locations: "locations",
  inspections: "markers",
};
const bounds: [number, number, number, number] = [77.49, 12.89, 77.69, 13.05];
export function installTiles(map: GLMap) {
  map.addSource("network", {
    type: "vector",
    tiles: [location.origin + "/tiles/inspection-v1/{z}/{x}/{y}.pbf"],
    bounds,
    minzoom: 7,
    maxzoom: 14,
  });
  map.addLayer({
    id: "zones",
    type: "fill",
    source: "network",
    "source-layer": "zones",
    paint: { "fill-color": layerDefaults.zones.color, "fill-opacity": 0.12 },
  });
  map.addLayer({
    id: "segments",
    type: "line",
    source: "network",
    "source-layer": "segments",
    paint: {
      "line-color": layerDefaults.segments.color,
      "line-width": [
        "interpolate",
        ["linear"],
        ["zoom"],
        9,
        0.7,
        13,
        2,
        14,
        1,
        17,
        3,
      ],
    },
  });
  map.addLayer({
    id: "locations",
    type: "circle",
    source: "network",
    "source-layer": "locations",
    minzoom: 13,
    paint: {
      "circle-color": layerDefaults.locations.color,
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 13, 1.6, 16, 5],
    },
  });
}
export function OverlayLayers({
  map,
  config,
  requests,
}: {
  map: GLMap;
  config: MapConfig;
  requests: string[];
}) {
  const [changes, set] = useState<Partial<Record<LayerKey, boolean>>>({});
  const [stats, update] = useState({
    zoom: map.getZoom(),
    zones: 0,
    segments: 0,
    locations: 0,
    loading: true,
  });
  const styles = { ...layerDefaults, ...config.layers };
  const on = (k: LayerKey) => changes[k] ?? styles[k].visible;
  const min = (k: LayerKey) =>
    Math.max(
      styles[k].minZoom,
      k === "locations" ? 13 : k === "inspections" ? 0 : 7,
    );
  useEffect(() => {
    if (!map.getCanvas()?.isConnected) return;
    for (const k of keys) {
      const id = ids[k],
        s = styles[k],
        property =
          k === "zones" ? "fill" : k === "segments" ? "line" : "circle";
      map.setLayoutProperty(id, "visibility", on(k) ? "visible" : "none");
      map.setLayerZoomRange(id, min(k), 24);
      map.setPaintProperty(
        id,
        `${property}-color` as const,
        k === "inspections"
          ? [
              "case",
              ["has", "point_count"],
              s.color,
              [">=", ["get", "risk"], config.highRisk],
              "#cd4215",
              "#007e73",
            ]
          : s.color,
      );
      map.setPaintProperty(id, `${property}-opacity` as const, s.opacity);
      if (k === "inspections")
        map.setPaintProperty(id, "circle-stroke-opacity", s.opacity);
      if (k === "zones")
        map.setPaintProperty(id, "fill-outline-color", s.color);
    }
    const counts = map.getContainer().querySelector<HTMLElement>(".geo-counts");
    if (counts) counts.style.opacity = String(styles.inspections.opacity);
    let timer: ReturnType<typeof setTimeout>;
    function refresh() {
      if (!map.getCanvas()?.isConnected) return;
      const seen = {
        zones: new Set(),
        locations: new Set(),
        segments: new Set(),
      };
      for (const f of map.queryRenderedFeatures({
        layers: ["zones", "segments", "locations"],
      })) {
        if (!f.layer) continue;
        const key = f.layer.id as keyof typeof seen;
        seen[key].add(f.id);
      }
      update({
        zoom: map.getZoom(),
        zones: seen.zones.size,
        segments: seen.segments.size,
        locations: seen.locations.size,
        loading: !map.isSourceLoaded("network"),
      });
    }
    function queue() {
      clearTimeout(timer);
      timer = setTimeout(refresh, 110);
    }
    function moving() {
      update((old) => ({ ...old, loading: true }));
    }
    map.on("movestart", moving);
    map.on("moveend", queue);
    map.on("sourcedata", queue);
    map.on("idle", queue);
    map.on("resize", queue);
    queue();
    return () => {
      clearTimeout(timer);
      map.off("movestart", moving);
      map.off("moveend", queue);
      map.off("sourcedata", queue);
      map.off("idle", queue);
      map.off("resize", queue);
    };
  }, [map, changes, config]);
  return (
    <div className="vt-panel">
      <div className="vt-controls">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={on(k)}
            onClick={() => set((old) => ({ ...old, [k]: !on(k) }))}
          >
            <i style={{ background: styles[k].color }} />
            {names[k]}
            {on(k) && stats.zoom < min(k) && <small>z{min(k)}+</small>}
          </button>
        ))}
      </div>
      <div className="vt-stats" aria-label="Visible vector features">
        {[
          ["Zoom", stats.zoom.toFixed(1)],
          ["Zones", stats.zones],
          [stats.zoom < 14 ? "Routes" : "Segments", stats.segments],
          ["Locations", stats.locations],
        ].map(([title, value]) => (
          <div key={title}>
            <small>{title}</small>
            <strong>{value.toLocaleString("en-US")}</strong>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            map.easeTo({ center: [77.59, 12.97], zoom: 14, duration: 550 })
          }
        >
          Street detail ↗
        </button>
      </div>
      <details>
        <summary>
          Vector tiles ·{" "}
          {stats.loading ? "Updating…" : requests.length + " unique requested"}
        </summary>
        <p>
          Pan to request tiles for the current view. Work locations appear at
          zoom 13 and individual segments at zoom 14. The 120 selectable
          inspections are a separate local dataset.
        </p>
        <p>Latest unique tiles · zoom / column / row</p>
        <code>
          {requests.slice(-6).reverse().join("  ·  ") || "No tile requests yet"}
        </code>
      </details>
    </div>
  );
}
