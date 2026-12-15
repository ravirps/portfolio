import React, { useState } from "react";
import { MultiSelect } from "./index";
export default {
  title: "Ravi UI/District picker",
  component: MultiSelect,
  tags: ["autodocs"],
  args: {
    label: "Districts",
    options: ["North", "South", "East", "West"],
    disabled: false,
  },
};
function Picker(
  args: Pick<
    React.ComponentProps<typeof MultiSelect>,
    "label" | "options" | "disabled"
  >,
) {
  const [value, set] = useState<string[]>([]);
  return (
    <>
      <MultiSelect {...args} value={value} onChange={set} />
      <p aria-live="polite">{value.join(", ") || "All districts"}</p>
    </>
  );
}
export const Searchable = { render: Picker };
export const Empty = { render: Picker, args: { options: [] } };
export const Disabled = { render: Picker, args: { disabled: true } };
