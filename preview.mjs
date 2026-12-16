import { verifySchema, checkDataViews } from "./sd-check.mjs";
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
        .forEach(
          (a) =>
            (a.href =
              document.querySelector("a.print-only[href^=https]").origin +
              "/" +
              a.hash),
        ),
    );
    await page.pdf({
      path: "apps/web/public/Ravi-Pratap-Singh.pdf",
      preferCSSPageSize: true,
    });
    await page.screenshot({ path: "/tmp/ravi-home.png" });
  } else {
    page.setDefaultTimeout(10000);
    if ((await page.locator(".row").count()) !== 7)
      throw Error("Expected seven experience entries");
    for (const id of [
      "schema",
      "ui",
      "map",
      "grid",
      "screens",
      "performance",
      "migration",
    ]) {
      await page.locator('.row[href="#' + id + '"]').waitFor();
    }
    const stories = (
      await (await page.request.get(url + "/storybook/index.json")).json()
    ).entries;
    const buttons = page.locator(".demo-links a");
    if ((await buttons.count()) !== 12) throw Error("Missing direct links");
    for (const button of await buttons.all()) {
      const link = new URL(await button.getAttribute("href"), url);
      const id =
        link.searchParams.get("id") ||
        link.searchParams.get("path")?.split("/").pop();
      if (id && !stories[id]) throw Error("Unknown story " + id);
      if (!(await page.request.get(link.href)).ok())
        throw Error("Broken demo " + link);
    }
    await page.locator(".row").first().click();
    await page.locator("dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    for (const [id, selector] of Object.entries({
      schema: ".cm-content",

      grid: ".ag-row",
      map: ".leaflet-container",
      performance: "button",
      migration: "pre",

      testing: "li",
      pipeline: "pre",
    })) {
      await page.goto(url + "/lab/" + id + "/");
      await page.locator(selector).first().waitFor();
      if (id === "schema") await verifySchema(page);
      if (id === "performance") {
        await page.locator("button").first().click();
        await page.locator("output").waitFor();
      }
      console.log(id, "OK");
    }
    await page.goto(url + "/#ui");
    await page.locator("dialog .cta").click();
    const frame = page.frameLocator("#storybook-preview-iframe");
    await frame.getByRole("heading", { name: "Inspection queue" }).waitFor();
    await frame.getByRole("button", { name: /Districts/ }).click();
    await frame.getByRole("searchbox").fill("nor");
    await frame.getByRole("checkbox", { name: "North" }).press("Space");
    await frame.getByRole("button", { name: "Done" }).click();
    await frame.getByText("2 of 12 assets").waitFor();
    const assign = frame.getByRole("button", { name: /Assign to crew/ });
    await assign.click();
    await frame.getByRole("button", { name: "Cancel" }).click();
    await assign.click();
    await frame.getByRole("button", { name: "Confirm" }).click();
    await frame.getByText("Assigned 2 to Crew A.").waitFor();
    await frame.getByText("0 of 12 assets").waitFor();
    await frame.getByText("Reset filters").click();
    await frame.getByRole("slider").press("End");
    await frame.getByText("0 of 12 assets").waitFor();
    console.log("Inspection workflow OK");

    await page.getByText("Field controls", { exact: false }).first().waitFor();
    await checkDataViews(page, url);
  }
} finally {
  await browser.close();
}
