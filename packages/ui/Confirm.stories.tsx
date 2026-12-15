import React, { useState } from "react";
import { Confirm } from "./index";
export default {
  title: "Ravi UI/Confirmation",
  component: Confirm,
  tags: ["autodocs"],
  args: {
    trigger: "Assign",
    title: "Assign inspection?",
    description: "Crew A will receive UT-1001.",
  },
};
export const Review = {
  render: (args: React.ComponentProps<typeof Confirm>) => {
    const [done, set] = useState(false);
    return (
      <>
        <Confirm {...args} onConfirm={() => set(true)} />
        <p role="status">{done ? "Assigned" : "Awaiting confirmation"}</p>
      </>
    );
  },
};
