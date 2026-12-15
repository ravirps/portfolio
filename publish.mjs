import { cpSync } from "node:fs";
cpSync("apps/web/out", "dist", { recursive: true });
cpSync("packages/ui/storybook-static", "dist/storybook", { recursive: true });
import { copyFileSync } from "node:fs";
copyFileSync("packages/ui/MAPBOX-GL-LICENSE.txt", "dist/MAPBOX-GL-LICENSE.txt");
