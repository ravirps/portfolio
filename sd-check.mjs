import assert from "node:assert/strict";
export async function verifySchema(page) {
  const byLabel = (label) => page.getByLabel(label);
  await byLabel("Pole ID").fill("UT-123");
  await byLabel("District").selectOption("Oak Ridge");
  const toggle = page.getByRole("switch");
  await toggle.click();
  const submit = page.getByText("Preview submission");
  await submit.click();
  await page.getByText("Enter a value.").waitFor();
  await byLabel("Escalation reason").fill("Fallen tree");
  await toggle.click();
  await submit.click();
  assert.deepEqual(
    JSON.parse(await page.locator(".sd-form pre").innerText()).values,
    { asset: "UT-123", district: "Oak Ridge", urgent: false, risk: 65 },
  );
  await byLabel("View as").selectOption("supervisor");
  await byLabel("Assign crew").selectOption("Pine 03");
  await byLabel("Utility").selectOption("coastal");
  await byLabel("Circuit reference").fill("SE-21");
  await byLabel("Utility").selectOption("valley");
  assert.equal(await byLabel("Pole ID").inputValue(), "UT-123");
  await page.getByRole("button", { name: "text", exact: true }).click();
  await byLabel("New text").waitFor();
  const editor = page.locator(".cm-content");
  await editor.click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText("{");
  await page.getByText(/Showing last valid form/).waitFor();
  assert.equal(await submit.isDisabled(), true);
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(
    '{"title":"Custom","fields":[{"id":"note","type":"text","label":"Site notes"}]}',
  );
  await byLabel("Site notes").waitFor();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await byLabel("Pole ID").waitFor();
  console.log("SDUI workflow OK");
}

export async function checkDataViews(page, url) {
  await page.goto(
    url +
      "/storybook/iframe.html?id=ravi-ui-sdui-linked--playground&viewMode=story",
  );
  await page.getByText("UT-1002", { exact: true }).first().click();
  const locator = page.getByLabel("Locate asset");
  await page.getByText("Selected asset · UT-1002").waitFor();
  assert.equal(await locator.inputValue(), "UT-1002");
  await locator.selectOption("UT-1040");
  await page.locator(".ag-row-selected").getByText("UT-1040").waitFor();
  await page.getByText("Configuration JSON").click();
  await page.getByLabel("Component JSON").fill("[]");
  await page.getByText(/Last valid preview/).waitFor();
  await page.getByText("Reset JSON").click();
  const editor = page.getByLabel("Component JSON");
  const config = JSON.parse(await editor.inputValue());
  config[0].zoom = 6;
  await editor.fill(JSON.stringify(config));
  const counts = page.locator(".geo-counts > div");
  await page
    .locator(".geo-counts")
    .getByText("120", { exact: true })
    .or(page.getByText(/WebGL is unavailable/))
    .first()
    .waitFor();
  if (!(await page.getByText(/WebGL is unavailable/).count())) {
    await page
      .locator(".geo-counts")
      .getByText("120", { exact: true })
      .waitFor();
    const bounds = await counts.first().boundingBox();
    await page.mouse.click(
      bounds.x + bounds.width / 2,
      bounds.y + bounds.height / 2,
    );
    await page
      .locator(".geo-counts")
      .getByText("120", { exact: true })
      .waitFor({ state: "hidden" });
    await counts.first().waitFor();
    console.log("Cluster counts and zoom OK");
    const tile = page.waitForResponse(
      (r) => r.url().includes("/tiles/inspection-v1/14/") && r.ok(),
    );
    await page.getByRole("button", { name: /Street detail/ }).click();
    await tile;
    await page.waitForFunction(
      () =>
        Number(
          document
            .querySelector(".vt-stats div:nth-child(3) strong")
            ?.textContent.replaceAll(",", ""),
        ) > 100,
    );
    const network = page.getByRole("button", { name: "Network", exact: true });
    await network.click();
    await page.waitForFunction(
      () =>
        document.querySelector(".vt-stats div:nth-child(3) strong")
          ?.textContent === "0",
    );
    console.log("Viewport vector tiles and layer controls OK");
  }
  console.log("Linked SDUI components OK");
}
