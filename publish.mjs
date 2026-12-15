import { cpSync } from "node:fs";
cpSync("apps/web/out", "dist", { recursive: true });
cpSync("packages/ui/storybook-static", "dist/storybook", { recursive: true });
