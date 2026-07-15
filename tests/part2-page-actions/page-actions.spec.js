// ============================================================
// PART 2: Page Actions - https://demoqa.com
// Scenario 1: Text Box
// Scenario 2: Check Box
// Scenario 3: Radio Button
// Scenario 4: Buttons
// ============================================================

const { test, expect } = require('@playwright/test');

test.describe('Part 2 - Page Actions on demoqa.com', () => {

  // ----------------------------------------------------------
  // SCENARIO 1: Text Box
  // ----------------------------------------------------------
  test('Scenario 1 - Text Box: Fill and Verify', async ({ page }) => {
    // Navigate to Elements > Text Box
    await page.goto('https://demoqa.com/text-box');

    // Enter Full Name
    await page.getByLabel('Full Name').fill('Rama Raju Venkata Penmatsa');

    // Enter Email
    await page.getByPlaceholder('name@example.com').fill('ramaraju@demoqa.com');

    // Enter Current Address
    await page.locator('#currentAddress').fill('123 Anna Nagar, Chennai - 600040');

    // Enter Permanent Address
    await page.locator('#permanentAddress').fill('456 Banjara Hills, Hyderabad - 500034');

    // Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // Verify submitted information
    const outputName    = page.locator('#name');
    const outputEmail   = page.locator('#email');
    const outputCurrent = page.locator('#currentAddress.mb-1');
    const outputPerm    = page.locator('#permanentAddress.mb-1');

    await expect(outputName).toContainText('Rama Raju Venkata Penmatsa');
    await expect(outputEmail).toContainText('ramaraju@demoqa.com');
    await expect(outputCurrent).toContainText('123 Anna Nagar, Chennai - 600040');
    await expect(outputPerm).toContainText('456 Banjara Hills, Hyderabad - 500034');

    console.log('✅ Scenario 1 - Text Box form submitted and verified!');
  });

  // ----------------------------------------------------------
  // SCENARIO 2: Check Box
  // ----------------------------------------------------------
  test('Scenario 2 - Check Box: Expand, Select, Verify', async ({ page }) => {
    await page.goto('https://demoqa.com/checkbox');

    // Expand all folders
    await page.locator('button[title="Expand all"]').click();

    // Select Desktop
    await page.locator('label[for="tree-node-desktop"]').click();
    await expect(page.locator('#result')).toBeVisible();
    console.log('✅ Desktop selected');

    // Deselect and select Documents
    await page.locator('label[for="tree-node-desktop"]').click(); // deselect
    await page.locator('label[for="tree-node-documents"]').click();
    await expect(page.locator('#result')).toBeVisible();
    console.log('✅ Documents selected');

    // Deselect and select Downloads
    await page.locator('label[for="tree-node-documents"]').click(); // deselect
    await page.locator('label[for="tree-node-downloads"]').click();
    await expect(page.locator('#result')).toBeVisible();
    console.log('✅ Downloads selected');

    // Verify success message contains selected item
    const result = page.locator('#result');
    await expect(result).toContainText('downloads');

    console.log('✅ Scenario 2 - Checkbox selections verified!');
  });

  // ----------------------------------------------------------
  // SCENARIO 3: Radio Button
  // ----------------------------------------------------------
  test('Scenario 3 - Radio Button: Select Yes and Verify', async ({ page }) => {
    await page.goto('https://demoqa.com/radio-button');

    // Select "Yes" radio button (label click since input is hidden)
    await page.locator('label[for="yesRadio"]').click();

    // Verify the displayed message
    const successMsg = page.locator('.mt-3 span.text-success');
    await expect(successMsg).toBeVisible();
    await expect(successMsg).toHaveText('Yes');

    console.log('✅ Scenario 3 - Radio Button "Yes" selected and verified!');
  });

  // ----------------------------------------------------------
  // SCENARIO 4: Buttons
  // ----------------------------------------------------------
  test('Scenario 4 - Buttons: Double Click, Right Click, Dynamic Click', async ({ page }) => {
    await page.goto('https://demoqa.com/buttons');

    // Double Click
    await page.dblclick('#doubleClickBtn');
    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');
    console.log('✅ Double Click verified');

    // Right Click
    await page.click('#rightClickBtn', { button: 'right' });
    await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');
    console.log('✅ Right Click verified');

    // Dynamic Click - locate by text since button has no unique ID
    await page.getByRole('button', { name: 'Click Me', exact: true }).last().click();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');
    console.log('✅ Dynamic Click verified');

    console.log('✅ Scenario 4 - All button actions verified!');
  });

});
