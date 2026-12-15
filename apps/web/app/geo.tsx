import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { filter } from "./model";
import { Range, Toggle } from "@ravi/ui";
export default function Geo() {
  const el = useRef<HTMLDivElement>(null),
    layer = useRef<L.LayerGroup | null>(null);
  const [min, set] = useState(75),
    [visible, show] = useState(true);
  useEffect(() => {
    const map = L.map(el.current!, { preferCanvas: true }).setView(
      [12.97, 77.59],
      11,
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    layer.current = L.layerGroup().addTo(map);
    return () => {
      map.remove();
    };
  }, []);
  useEffect(() => {
    const group = layer.current!;
    group.clearLayers();
    if (visible)
      filter(min).forEach((a) =>
        L.circleMarker([a.lat, a.lng], {
          radius: 5,
          color: a.risk >= 90 ? "#bd3813" : "#136364",
          fillOpacity: 0.7,
          weight: 1,
        })
          .bindPopup(a.asset + " · Risk " + a.risk)
          .addTo(group),
      );
  }, [min, visible]);
  return (
    <>
      <div className="tools">
        <Range label="Minimum risk" value={min} onChange={set} />
        <Toggle label="Inspections" value={visible} onChange={show} />
        {visible ? filter(min).length : 0} assets · Orange ≥ 90
      </div>
      <div ref={el} style={{ height: 440 }} />
    </>
  );
}
