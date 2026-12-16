# Ravi Pratap Singh · Interactive résumé

Run npm ci and npm run build with Node 22. Serve dist with python3 -m http.server 4382 -d dist. Open http://127.0.0.1:4382 and run node preview.mjs to exercise exported routes in Chrome on macOS or Playwright Chromium on Linux.

For local development run npm test to generate the sample coverage report, then npm run dev. The standalone Storybook is bundled at /storybook/ in the static export. To refresh the PDF after content changes run node preview.mjs pdf against the freshly built local server and rebuild. The résumé and labs share apps/web/app/content.ts.

All demonstrations are independent recreations with synthetic records. Coverage measures model.ts and the SDUI engine. Historical metrics describe professional work. Map tiles are fetched from OpenStreetMap.

## SDUI data views

Open Storybook → Ravi UI → SDUI → Linked, Map or Table. Edit the JSON in each story. In /lab/schema/ add a datatable and a map to the same form to share the selected inspection. Data views are display-only and stay out of the submission. Configuration is validated against the shared Zod schemas in packages/ui/schemas.ts.

The token-free renderer uses the BSD-licensed Mapbox GL JS 1.13.3 with OpenStreetMap raster tiles. The public tile service is for lightweight demos. For Mapbox-hosted streets set NEXT_PUBLIC_MAPBOX_TOKEN to a public pk. token in Vercel Preview and rebuild. The browser then loads Mapbox GL JS 3. Use a token scoped to your domains. No secret token belongs in the browser.

## Vector tiles

The build runs `npm run tiles` before export. It produces deterministic Mapbox Vector Tiles in apps/web/public/tiles/inspection-v1 and verifies unique IDs by decoding the highest zoom. No production or customer data is used. For local standalone Storybook run the tile command first and serve apps/web/public as a static directory.

The viewport requests bounded XYZ tiles for zooms 7–14. Lower zooms use 25 overview routes. Work locations start at zoom 13 and 150,000 synthetic segments replace overview routes at zoom 14. Zooms above 14 reuse the highest detail tiles. Visible counts deduplicate clipped features by ID. The request list records unique tile coordinates requested by the renderer, including cached tiles, and excludes the background map. Inspections are a separate local GeoJSON source for linked grid selection.

In the map JSON, layers accepts zones, segments, locations and inspections. Each entry sets visible, color (six-digit hex), opacity (0–1), and minZoom (0–18). Missing entries use the layer defaults. The inspections color applies to clusters. Toggle buttons override visibility for the current preview.
