import { chromium } from "playwright";
const browser = await chromium.launch(
  process.platform === "darwin" ? { channel: "chrome" } : {},
);
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 920 },
  });
  const url = process.env.URL || "http://127.0.0.1:4382";
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  if (process.argv.includes("pdf")) {
    await page.evaluate(() =>
      document
        .querySelectorAll(".row")
        .forEach((a) => a.removeAttribute("href")),
    );
    await page.pdf({
      path: "apps/web/public/Ravi-Pratap-Singh.pdf",
      preferCSSPageSize: true,
    });
    await page.screenshot({ path: "/tmp/ravi-home.png" });
  } else {
    page.setDefaultTimeout(10000);
    await page.locator(".row").first().click();
    await page.locator("dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    for (const [id, selector] of Object.entries({
      schema: "textarea",
      tenants: "select",
      grid: ".ag-row",
      map: ".leaflet-container",
      performance: "button",
      migration: "pre",
      state: "button",
      testing: "li",
      pipeline: "pre",
    })) {
      await page.goto(url + "/lab/" + id + "/");
      await page.locator(selector).first().waitFor();
      if (id === "performance") {
        await page.locator("button").first().click();
        await page.locator("output").waitFor();
      }
      console.log(id, "OK");
    }
    await page.goto(url + "/storybook/");
    await page.getByText("Field controls", { exact: false }).first().waitFor();
  }
} finally {
  await browser.close();
}
