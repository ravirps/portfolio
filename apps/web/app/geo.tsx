import { InspectionMap } from "@ravi/ui/data";
import { mapExample, inspections } from "@ravi/ui/schemas";
import { Range } from "@ravi/ui";
import { useMemo, useState } from "react";
export default function Geo() {
  const [selected, select] = useState(""),
    [risk, setRisk] = useState(1);
  const config = useMemo(() => ({ ...mapExample, minRisk: risk }), [risk]);
  return (
    <div className="utility-lab">
      <InspectionMap
        config={config}
        rows={inspections}
        selected={selected}
        onSelect={select}
        token={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      />
      <div className="tools">
        <Range
          label="Minimum inspection risk"
          value={risk}
          onChange={setRisk}
        />
        <a href="/storybook/?path=/story/ravi-ui-sdui-map--playground">
          Edit layers in Storybook ↗
        </a>
      </div>
    </div>
  );
}
