# Ravi Pratap Singh · Interactive résumé

Run npm ci and npm run build with Node 22. Serve dist with python3 -m http.server 4382 -d dist. Open http://127.0.0.1:4382 and run node preview.mjs to exercise exported routes in Chrome on macOS or Playwright Chromium on Linux.

For local development run npm test to generate the sample coverage report, then npm run dev. The standalone Storybook is bundled at /storybook/ in the static export. To refresh the PDF after content changes run node preview.mjs pdf against the freshly built local server and rebuild. The résumé and labs share apps/web/app/content.ts.

All demonstrations are independent recreations with synthetic records. Coverage measures model.ts and the SDUI engine. Historical metrics describe professional work. Map tiles are fetched from OpenStreetMap.

## SDUI data views

Open Storybook → Ravi UI → SDUI → Linked, Map or Table. Edit the JSON in each story. In /lab/schema/ add a datatable and a map to the same form to share the selected inspection. Data views are display-only and stay out of the submission. Configuration is validated against the shared Zod schemas in packages/ui/schemas.ts.

The token-free renderer uses the BSD-licensed Mapbox GL JS 1.13.3 with OpenStreetMap raster tiles. The public tile service is for lightweight demos. For Mapbox-hosted streets set NEXT_PUBLIC_MAPBOX_TOKEN to a public pk. token in Vercel Preview and rebuild. The browser then loads Mapbox GL JS 3. Use a token scoped to your domains. No secret token belongs in the browser.
