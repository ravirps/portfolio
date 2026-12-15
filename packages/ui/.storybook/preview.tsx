import React from "react";
import type { Preview } from "@storybook/react-vite";
const preview: Preview = {
  globalTypes: {
    theme: {
      toolbar: {
        icon: "paintbrush",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: {
    layout: "fullscreen",
    options: {
      storySort: {
        order: [
          "Ravi UI",
          [
            "Inspection workspace",
            "Field controls",
            "Button",
            "Text field",
            "District picker",
            "Confirmation",
          ],
        ],
      },
    },
  },
  decorators: [
    (Story, ctx) => {
      React.useLayoutEffect(() => {
        document.documentElement.dataset.theme = ctx.globals.theme;
      }, [ctx.globals.theme]);
      return (
        <div
          style={{
            font: "15px/1.55 system-ui",
            padding: "clamp(18px,5vw,60px)",
            background: "var(--ru-bg)",
            color: "var(--ru-fg)",
            minHeight: ctx.viewMode === "docs" ? 0 : "100vh",
            boxSizing: "border-box",
          }}
        >
          <div style={{ maxWidth: 720, margin: "auto" }}>
            <Story />
          </div>
        </div>
      );
    },
  ],
};
export default preview;
