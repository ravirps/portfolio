import React, { useId } from "react";
import { Switch, Slider, Tabs, Popover, Checkbox, Dialog } from "radix-ui";
import "./ui.css";

type Control<T> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
};
export function Toggle({ label, value, onChange, disabled }: Control<boolean>) {
  return (
    <label className="ru-toggle">
      <Switch.Root
        disabled={disabled}
        checked={value}
        onCheckedChange={onChange}
      >
        <Switch.Thumb />
      </Switch.Root>
      {label}
    </label>
  );
}
export function Range({ label, value, onChange, disabled }: Control<number>) {
  return (
    <div className="ru-range">
      {label} · {value}
      <Slider.Root
        disabled={disabled}
        min={1}
        max={100}
        value={[value]}
        onValueChange={([v]) => onChange(v)}
      >
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb aria-label={label} />
      </Slider.Root>
    </div>
  );
}
export function Panels({ items }: { items: Record<string, React.ReactNode> }) {
  return (
    <Tabs.Root className="ru-panels" defaultValue={Object.keys(items)[0]}>
      <Tabs.List>
        {Object.keys(items).map((k) => (
          <Tabs.Trigger key={k} value={k}>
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
export function Button({
  variant = "primary",
  busy = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: "primary" | "secondary";
  busy?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      className={"ru-btn " + variant}
      disabled={busy || props.disabled}
      aria-busy={busy}
    >
      {busy ? "Saving…" : children}
    </button>
  );
}
export function TextField({
  label,
  error,
  hint,
  ...props
}: React.ComponentProps<"input"> & {
  label: string;
  error?: string;
  hint?: string;
}) {
  const id = useId();
  return (
    <div className="ru-field">
      <label htmlFor={id}>{label}</label>
      <input
        {...props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error || hint ? id + "-help" : undefined}
      />
      {(error || hint) && (
        <div id={id + "-help"} role={error ? "alert" : undefined}>
          {error || hint}
        </div>
      )}
    </div>
  );
}
export function MultiSelect({
  label,
  value,
  onChange,
  options,
  disabled,
}: Control<string[]> & { options: string[] }) {
  const [query, set] = React.useState("");
  const matches = options.filter((o) =>
    o.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Popover.Root onOpenChange={() => set("")}>
      <Popover.Trigger disabled={disabled} className="ru-btn secondary">
        {label} · {value.length || "All"} ⌄
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={label}
          className="ru-menu"
          sideOffset={6}
          collisionPadding={10}
        >
          <TextField
            type="search"
            label={"Find " + label.toLowerCase()}
            value={query}
            onChange={(e) => set(e.target.value)}
          />
          {matches.map((o) => (
            <label className="ru-option" key={o}>
              <Checkbox.Root
                checked={value.includes(o)}
                onCheckedChange={(checked) =>
                  onChange(
                    checked ? [...value, o] : value.filter((x) => x !== o),
                  )
                }
              >
                <Checkbox.Indicator>✓</Checkbox.Indicator>
              </Checkbox.Root>
              {o}
            </label>
          ))}
          {!matches.length && <p role="status">No matches</p>}
          <div className="ru-actions">
            <Button variant="secondary" onClick={() => onChange([])}>
              Clear
            </Button>
            <Popover.Close asChild>
              <Button>Done</Button>
            </Popover.Close>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
export function Confirm({
  trigger,
  title,
  description,
  onConfirm,
}: {
  trigger: string;
  title: string;
  description: string;
  onConfirm: () => void;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>{trigger}</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="ru-overlay" />
        <Dialog.Content className="ru-dialog">
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Description>{description}</Dialog.Description>
          <div className="ru-actions">
            <Dialog.Close asChild>
              <Button variant="secondary">Cancel</Button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <Button onClick={onConfirm}>Confirm</Button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
