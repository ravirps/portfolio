import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: ["model.test.ts"],
    reporters: ["default", "json"],
    outputFile: "apps/web/public/tests.json",
    coverage: {
      include: ["apps/web/app/model.ts"],
      reporter: ["text", "json-summary"],
      reportsDirectory: "apps/web/public/coverage",
    },
  },
});
