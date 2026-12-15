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
