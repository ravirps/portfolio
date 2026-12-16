export default {
  framework: "@storybook/react-vite",
  staticDirs: [{ from: "../../../apps/web/public/tiles", to: "/tiles" }],
  async viteFinal(config: import("vite").UserConfig) {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    return {
      ...config,
      define: {
        ...config.define,
        "process.env.NEXT_PUBLIC_MAPBOX_TOKEN": JSON.stringify(
          token?.startsWith("pk.") ? token : "",
        ),
      },
    };
  },
  stories: ["../*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
};
