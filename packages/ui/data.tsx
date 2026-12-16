/// <reference path="./classic.d.ts" />
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, type GridApi } from "ag-grid-community";
import type { Map as GLMap } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { type Inspection, type TableConfig, type MapConfig } from "./schemas";
import "./data.css";
import { installTiles, OverlayLayers } from "./OverlayLayers";
type Props<C> = {
  config: C;
  rows: Inspection[];
  selected?: string;
  onSelect: (asset: string) => void;
};
const modules = [AllCommunityModule];
export function DataTable({
  config,
  rows,
  selected,
  onSelect,
}: Props<TableConfig>) {
  const [query, setQuery] = useState(""),
    [api, setApi] = useState<GridApi<Inspection>>();
  const data = useMemo(
    () => rows.filter((r) => r.risk >= (config.minRisk ?? 0)),
    [rows, config.minRisk],
  );
  const defs = useMemo(
    () =>
      config.columns.map((field) => ({
        field,
        flex: 1,
        minWidth: 100,
        filter: true,
        sortable: true,
        resizable: true,
      })),
    [config.columns],
  );
  useEffect(() => {
    if (!api || api.isDestroyed()) return;
    const node = selected ? api.getRowNode(selected) : null;
    if (!node) {
      api.deselectAll();
      return;
    }
    node.setSelected(true, true);
    if (node.rowIndex != null) {
      api.paginationGoToPage(Math.floor(node.rowIndex / config.pageSize));
      api.ensureNodeVisible(node);
    }
  }, [api, selected, config.pageSize, data]);
  return (
    <div className="geo-data">
      {config.search && (
        <input
          aria-label="Search inspections"
          placeholder="Search inspections…"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.preventDefault();
          }}
        />
      )}
      <div style={{ height: Math.min(480, 140 + config.pageSize * 42) }}>
        <AgGridReact<Inspection>
          modules={modules}
          rowData={data}
          columnDefs={defs}
          getRowId={({ data }) => data.asset}
          onGridReady={({ api }) => setApi(api)}
          rowSelection={{
            mode: "singleRow",
            checkboxes: false,
            enableClickSelection: "enableSelection",
          }}
          onRowClicked={(e) => {
            if (e.data) onSelect(e.data.asset);
          }}
          onCellKeyDown={(e) => {
            if ((e.event as KeyboardEvent)?.key === "Enter" && e.data)
              onSelect(e.data.asset);
          }}
          pagination
          paginationPageSize={config.pageSize}
          paginationPageSizeSelector={false}
          quickFilterText={config.search ? query : ""}
        />
      </div>
    </div>
  );
}
// The raster style has no glyph server. Project the cluster counts over the
// rendered circles so both map styles can use the same local typography.
function showClusterCounts(map: GLMap) {
  const overlay = document.createElement("div");
  overlay.className = "geo-counts";
  map.getCanvasContainer().append(overlay);
  const labels = new Map<number, HTMLDivElement>();
  function sync() {
    const visible = new Set<number>();
    for (const feature of map.queryRenderedFeatures({
      layers: ["markers"],
      filter: ["has", "point_count"],
    })) {
      if (feature.geometry.type !== "Point" || !feature.properties) continue;
      const { cluster_id: id, point_count: count } = feature.properties;
      if (visible.has(id)) continue;
      visible.add(id);
      let label = labels.get(id);
      if (!label) {
        label = document.createElement("div");
        label.textContent = String(count);
        labels.set(id, label);
        overlay.append(label);
      }
      if (label.textContent !== String(count))
        label.textContent = String(count);
      const point = map.project(
        feature.geometry.coordinates as [number, number],
      );
      label.style.transform = `translate(${point.x}px,${point.y}px) translate(-50%,-50%)`;
    }
    for (const [id, label] of labels)
      if (!visible.has(id)) {
        label.remove();
        labels.delete(id);
      }
  }
  map.on("render", sync);
  map.once("remove", () => {
    map.off("render", sync);
    overlay.remove();
  });
}

export function InspectionMap({
  config,
  rows,
  selected,
  onSelect,
  token,
}: Props<MapConfig> & { token?: string }) {
  const el = useRef<HTMLDivElement>(null),
    [map, setMap] = useState<GLMap>(),
    [error, fail] = useState(""),
    [fallback, useFallback] = useState(false);
  const [requests, log] = useState<string[]>([]);
  const callback = useRef(onSelect);
  callback.current = onSelect;
  const access = !fallback && token?.startsWith("pk.") ? token : undefined;
  const data = useMemo(
    () => rows.filter((r) => r.risk >= (config.minRisk ?? 0)),
    [rows, config.minRisk],
  );
  const [lng, lat] = config.center;
  useEffect(() => {
    let disposed = false,
      m: GLMap | undefined,
      observer: ResizeObserver | undefined;
    fail("");
    log([]);
    async function mount() {
      const gl = access
        ? (await import("mapbox-gl")).default
        : (await import("mapbox-gl-classic")).default;
      if (disposed || !el.current) return;
      const instance = new gl.Map({
        container: el.current,
        transformRequest(url) {
          const tile = url.match(
            /\/tiles\/inspection-v1\/(\d+\/\d+\/\d+)\.pbf/,
          );
          if (tile && !disposed)
            log((old) => (old.includes(tile[1]) ? old : [...old, tile[1]]));
          return { url };
        },
        accessToken: access,
        center: [lng, lat],
        zoom: config.zoom,
        style: access
          ? "mapbox://styles/mapbox/streets-v12"
          : {
              version: 8,
              sources: {
                base: {
                  type: "raster",
                  tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
                  tileSize: 256,
                  maxzoom: 19,
                  attribution:
                    '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
                },
              },
              layers: [
                {
                  id: "streets",
                  type: "raster",
                  source: "base",
                  paint: {
                    "raster-saturation": -0.68,
                    "raster-contrast": -0.24,
                    "raster-brightness-min": 0.22,
                  },
                },
              ],
            },
      });
      m = instance;
      instance.addControl(
        new gl.NavigationControl({ showCompass: false }),
        "top-right",
      );
      observer = new ResizeObserver(() => instance.resize());
      observer.observe(el.current);
      instance.on("error", (e) => {
        if (disposed) return;
        if (access && !("sourceId" in e && e.sourceId === "network"))
          useFallback(true);
        else fail("Some map resources could not load. Check your connection.");
      });
      instance.once("style.load", () => {
        if (disposed) return;
        installTiles(instance);
        instance.addSource("assets", {
          type: "geojson",
          cluster: config.cluster,
          clusterRadius: 34,
          data: { type: "FeatureCollection", features: [] },
        });
        instance.addLayer({
          id: "markers",
          type: "circle",
          source: "assets",
          paint: {
            "circle-color": [
              "case",
              ["has", "point_count"],
              "#25415c",
              [">=", ["get", "risk"], config.highRisk],
              "#cd4215",
              "#007e73",
            ],
            "circle-radius": [
              "case",
              ["has", "point_count"],
              ["step", ["get", "point_count"], 13, 10, 15, 100, 19],
              6,
            ],
            "circle-stroke-width": 2,
            "circle-stroke-color": "#ffffff",
          },
        });
        if (config.cluster) showClusterCounts(instance);
        instance.on("click", "markers", (e) => {
          const f = e.features?.[0];
          if (!f || f.geometry.type !== "Point") return;
          if (f.properties?.point_count)
            instance.easeTo({
              center: f.geometry.coordinates as [number, number],
              zoom: instance.getZoom() + 2,
            });
          else callback.current(f.properties?.asset);
        });
        instance.on(
          "mouseenter",
          "markers",
          () => (instance.getCanvas().style.cursor = "pointer"),
        );
        instance.on(
          "mouseleave",
          "markers",
          () => (instance.getCanvas().style.cursor = ""),
        );
        setMap(instance);
      });
    }
    mount().catch(() => {
      if (!disposed) {
        if (access) useFallback(true);
        else fail("WebGL is unavailable. Use the asset list below.");
      }
    });
    return () => {
      disposed = true;
      observer?.disconnect();
      m?.remove();
      setMap(undefined);
    };
  }, [access, lng, lat, config.zoom, config.cluster]);
  useEffect(() => {
    if (!map?.getCanvas()?.isConnected) return;
    map.getSource<import("mapbox-gl").GeoJSONSource>("assets")?.setData({
      type: "FeatureCollection",
      features: data.map((r) => ({
        type: "Feature",
        properties: { asset: r.asset, risk: r.risk },
        geometry: { type: "Point", coordinates: [r.lng, r.lat] },
      })),
    });
  }, [data, map]);
  const active = data.find((r) => r.asset === selected);
  useEffect(() => {
    if (!map || !active || !map.getCanvas()?.isConnected) return;
    map.easeTo({
      center: [active.lng, active.lat],
      zoom: Math.max(14, config.zoom),
      duration: 350,
    });
    const pin = document.createElement("div");
    pin.className = "geo-pin";
    let marker: { remove: () => void } | undefined,
      disposed = false;
    void (access ? import("mapbox-gl") : import("mapbox-gl-classic")).then(
      ({ default: gl }) => {
        if (!disposed)
          marker = new gl.Marker({ element: pin })
            .setLngLat([active.lng, active.lat])
            .addTo(map);
      },
    );
    return () => {
      disposed = true;
      marker?.remove();
    };
  }, [map, active, access, config.zoom]);
  return (
    <div className="geo-data">
      <div ref={el} className="geo-canvas" />
      {error && <div role="status">{error}</div>}
      {map && (
        <OverlayLayers
          key={JSON.stringify(config.layers)}
          map={map}
          config={config}
          requests={requests}
        />
      )}
      <div className="geo-key">
        <b>{data.length} assets</b>
        <div>● Below {config.highRisk}</div>
        <div>● Risk ≥ {config.highRisk}</div>
        {config.cluster && (
          <div style={{ color: config.layers?.inspections?.color }}>
            ● Cluster
          </div>
        )}
      </div>
      <div className="geo-tools">
        <select
          aria-label="Locate asset"
          value={active?.asset ?? ""}
          onChange={(e) => onSelect(e.target.value)}
        >
          <option value="">Locate asset…</option>
          {data.map((r) => (
            <option value={r.asset} key={r.asset}>
              {r.asset} · Risk {r.risk}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            onSelect("");
            map?.easeTo({ center: [lng, lat], zoom: config.zoom });
          }}
        >
          Reset view
        </button>
      </div>
      {active && (
        <div role="status">
          {active.asset} · {active.district} · Risk {active.risk} ·{" "}
          {active.status}
        </div>
      )}
    </div>
  );
}
