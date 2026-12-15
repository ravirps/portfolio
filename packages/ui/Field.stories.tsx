import { TextField } from "./index";
export default {
  title: "Ravi UI/Text field",
  component: TextField,
  tags: ["autodocs"],
  args: {
    label: "Asset ID",
    hint: "Use the UT-1234 format.",
    placeholder: "UT-1001",
    error: "",
  },
};
export const Default = {};
export const Invalid = {
  args: { defaultValue: "UT", error: "Enter four digits after UT-." },
};
export const ReadOnly = { args: { defaultValue: "UT-1001", readOnly: true } };
