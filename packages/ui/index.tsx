import React from "react";
import { Switch, Slider, Tabs } from "radix-ui";
export function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label style={{ display: "inline-flex", gap: 10, alignItems: "center" }}>
      <Switch.Root
        checked={value}
        onCheckedChange={onChange}
        style={{
          background: value ? "#d34419" : "#868887",
          border: 0,
          width: 40,
          height: 24,
          borderRadius: 20,
          padding: 4,
          cursor: "pointer",
        }}
      >
        <Switch.Thumb
          style={{
            display: "block",
            background: "white",
            borderRadius: 20,
            width: 16,
            height: 16,
            transform: value ? "translateX(16px)" : "none",
          }}
        />
      </Switch.Root>
      {label}
    </label>
  );
}
export function Range({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <div>
      {label} · {value}
      <Slider.Root
        min={1}
        max={100}
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        style={{
          display: "flex",
          position: "relative",
          alignItems: "center",
          height: 32,
          touchAction: "none",
        }}
      >
        <Slider.Track
          style={{
            height: 4,
            flex: 1,
            background: "#aaa",
            position: "relative",
          }}
        >
          <Slider.Range
            style={{ background: "#d34419", height: 4, position: "absolute" }}
          />
        </Slider.Track>
        <Slider.Thumb
          aria-label={label}
          style={{
            display: "block",
            width: 16,
            height: 16,
            borderRadius: 20,
            background: "#d34419",
          }}
        />
      </Slider.Root>
    </div>
  );
}
export function Panels({ items }: { items: Record<string, React.ReactNode> }) {
  return (
    <Tabs.Root defaultValue={Object.keys(items)[0]}>
      <Tabs.List>
        {Object.keys(items).map((k) => (
          <Tabs.Trigger
            style={{ padding: 12, cursor: "pointer" }}
            key={k}
            value={k}
          >
            {k}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {Object.entries(items).map(([k, v]) => (
        <Tabs.Content key={k} value={k}>
          {v}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
