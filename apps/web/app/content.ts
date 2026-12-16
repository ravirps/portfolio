export const profile = {
  name: "Ravi Pratap Singh",
  title: "Software Engineer | Frontend & Platform Engineering",
  email: "ravipratap.singh.che17@itbhu.ac.in",
  phone: "+91 8601065279",
  portfolio: "https://portfolio-one-sand-82.vercel.app",
  github: "https://github.com/ravirps",
  linkedin: "https://linkedin.com/in/ravi-singh-iitbhu",
  summary:
    "I have 5+ years of experience building multi-tenant enterprise SaaS platforms at AiDash. I led development of a server-driven UI framework, built data-intensive maps and tables, and modernized a React codebase with over 200,000 lines of code.",
  skills: [
    ["Languages", "JavaScript (ES6+), TypeScript, SQL"],
    [
      "Frontend & state management",
      "React.js, Next.js, Redux Toolkit, React Query",
    ],
    ["Data visualization", "Mapbox GL JS, AG Grid"],
    [
      "Architecture & performance",
      "Design systems, frontend architecture, server-driven UI, Core Web Vitals, Webpack",
    ],
    [
      "Testing & developer tools",
      "Jest, React Testing Library, Cypress, Playwright, Storybook, Vite",
    ],
  ],
} as const;
export const work = [
  [
    "schema",
    "Server-driven UI",
    "Architected a server-driven UI framework that let teams customize application screens for each tenant through backend configuration without frontend deployments.",
    "Edit live JSON",
    "I designed the framework so the backend could control how the frontend rendered and configured screens for each utility.",
    "Switch utilities or edit the JSON. Inspect which controls appear and what the form submits.",
  ],
  [
    "ui",
    "Configurable components",
    "Designed a JSON-driven configuration engine and built 15+ reusable UI components with standardized APIs for customizing properties, behavior and screen layouts.",
    "Explore Storybook",
    "I defined consistent component APIs so tenants could configure how screens looked and behaved through the backend.",
    "Filter the inspection queue and assign a crew. Explore the individual controls in Storybook.",
  ],
  [
    "map",
    "Geospatial visualization",
    "Developed AiDash Map with React Map GL and Mapbox GL JS, including configurable layers, clustering, vector tiles and viewport-based loading. Validated scalability with 150K+ segments and 70K work locations.",
    "Explore Mapbox",
    "I built the map as a reusable component. It loaded data for the current viewport so users could explore large datasets.",
    "Toggle layers, zoom into clusters and inspect vector tile requests. The map uses synthetic data.",
  ],
  [
    "grid",
    "Enterprise data grids",
    "Built reusable AG Grid Enterprise wrappers with a server-side row model, advanced filtering and persistent state for consistent tables across feature modules.",
    "Open data explorer",
    "I standardized how feature modules configured and integrated data-intensive tables.",
    "Filter records, sort a column or drag a header, then reload. This AG Grid Community example uses local data and saves column settings in your browser.",
  ],
  [
    "screens",
    "Faster screen delivery",
    "Reduced new-screen development time from weeks to days by combining reusable UI components with backend-driven JSON configuration.",
    "Configure a screen",
    "I used shared components and backend configuration to eliminate repetitive frontend implementation and deployment cycles for tenant-specific requirements.",
    "Open Configuration JSON and change the table columns or map settings. Both views share the selected inspection.",
  ],
  [
    "performance",
    "Performance engineering",
    "Improved critical application load times from 7.8–10 seconds to 2.5–3.9 seconds using Webpack Bundle Analyzer and Sentry Web Vitals to identify and monitor bottlenecks.",
    "Run benchmark",
    "I analyzed the application bundle, optimized the frontend and tracked how the changes affected critical load times.",
    "Compare DOM creation and layout times for a full list and a smaller window of rows. This browser experiment measures a different workload from the AiDash application.",
  ],
  [
    "migration",
    "React modernization",
    "Upgraded a 200K+ line codebase to React 17.0.2 and react-scripts 5.0.1, updated 50+ dependencies and independently resolved 387 TypeScript errors under stricter compiler settings. Expanded Cypress coverage across 30+ critical user flows and improved CI/CD quality checks.",
    "Read walkthrough",
    "I upgraded React to 17.0.2 and react-scripts to 5.0.1, resolved errors exposed by stricter compiler settings and expanded end-to-end tests.",
    "Select a migration stage to inspect a reconstructed example. The test report and build pipeline cover this portfolio.",
  ],
] as const;
export const examples = [
  [
    "testing",
    "Portfolio test report",
    "",
    "",
    "Vitest checks the portfolio’s filtering and schema logic. Playwright exercises the exported website.",
    "Inspect unit tests and coverage generated at build time.",
  ],
  [
    "pipeline",
    "Portfolio build pipeline",
    "",
    "",
    "GitHub Actions tests, builds and verifies this portfolio.",
    "Inspect the stages or open the public workflow history.",
  ],
  [
    "map",
    "Utility network map",
    "",
    "",
    "Mapbox GL JS requests vector tiles for the viewport. Overview tiles contain simplified routes. Street-level tiles contain 150,000 synthetic segments and 70,000 work locations across the dataset. A separate layer clusters 120 selectable inspections.",
    "Try Street detail, then pan across the network. Expand Vector tiles to inspect requests as the visible area changes.",
  ],
] as const;
export const stories = {
  schema: "ravi-ui-sdui-linked--playground",
  grid: "ravi-ui-sdui-table--playground",
  ui: "ravi-ui-inspection-workspace--plan-inspections",
  map: "ravi-ui-sdui-map--playground",
  screens: "ravi-ui-sdui-linked--playground",
};

type Achievement = (typeof work)[number][0];
const canvas = (id: string) =>
  "/storybook/iframe.html?id=" + id + "&viewMode=story";
export const demos: Record<Achievement, string> = {
  schema: "/lab/schema/",
  ui: canvas(stories.ui),
  map: "/lab/map/",
  grid: "/lab/grid/",
  screens: canvas(stories.screens),
  performance: "/lab/performance/",
  migration: "/lab/migration/",
};
