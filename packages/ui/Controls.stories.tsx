import React, { useState } from "react";
import { Toggle, Range, Panels } from "./index";
export default { title: "Ravi UI / Field controls", tags: ["autodocs"] };
export const LayerSwitch = {
  args: { label: "Show risk layer" },
  render: ({ label }: { label: string }) => {
    const [v, set] = useState(true);
    return <Toggle label={label} value={v} onChange={set} />;
  },
};
export const Threshold = {
  args: { label: "Risk threshold" },
  render: ({ label }: { label: string }) => {
    const [v, set] = useState(45);
    return <Range label={label} value={v} onChange={set} />;
  },
};
export const Views = () => (
  <Panels items={{ Overview: "28 locations", Alerts: "2 inspections due" }} />
);
