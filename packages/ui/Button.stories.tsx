import { Button } from "./index";
export default {
  title: "Ravi UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Assign crew",
    busy: false,
    disabled: false,
    variant: "primary",
  },
  argTypes: {
    variant: { control: "radio", options: ["primary", "secondary"] },
  },
};
export const Primary = {};
export const Secondary = { args: { variant: "secondary" } };
export const Saving = { args: { busy: true } };
export const Unavailable = { args: { disabled: true } };
