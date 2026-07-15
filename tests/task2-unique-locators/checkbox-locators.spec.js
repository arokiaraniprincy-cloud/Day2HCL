// ============================================================
// TASK 2: Unique Locator Challenge - https://demoqa.com/checkbox
// ============================================================

const { test, expect } = require('@playwright/test');

test.describe('Task 2 - Unique Locators on demoqa.com/checkbox', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/checkbox');
  });

  // ----------------------------------------------------------
  // Locator 1: Expand All Button
  // ----------------------------------------------------------
  test('Locate: Expand All Button', async ({ page }) => {
    // Most reliable: button with title attribute "Expand all"
    const expandAllBtn = page.locator('button[title="Expand all"]');
    await expect(expandAllBtn).toBeVisible();
    console.log('✅ Expand All button located');
  });

  // ----------------------------------------------------------
  // Locator 2: Home Checkbox
  // ----------------------------------------------------------
  test('Locate: Home Checkbox', async ({ page }) => {
    // Locate label for "Home" and click it
    const homeCheckbox = page.locator('label[for="tree-node-home"]');
    await expect(homeCheckbox).toBeVisible();
    console.log('✅ Home checkbox located');
  });

  // ----------------------------------------------------------
  // Locator 3: Desktop Checkbox (after expanding)
  // ----------------------------------------------------------
  test('Locate: Desktop Checkbox', async ({ page }) => {
    // First expand all
    await page.locator('button[title="Expand all"]').click();

    // Locate Desktop checkbox label
    const desktopCheckbox = page.locator('label[for="tree-node-desktop"]');
    await expect(desktopCheckbox).toBeVisible();
    console.log('✅ Desktop checkbox located');
  });

  // ----------------------------------------------------------
  // Locator 4: Downloads Checkbox (after expanding)
  // ----------------------------------------------------------
  test('Locate: Downloads Checkbox', async ({ page }) => {
    // First expand all
    await page.locator('button[title="Expand all"]').click();

    // Locate Downloads checkbox label
    const downloadsCheckbox = page.locator('label[for="tree-node-downloads"]');
    await expect(downloadsCheckbox).toBeVisible();
    console.log('✅ Downloads checkbox located');
  });

  // ----------------------------------------------------------
  // Locator 5: Result Section
  // ----------------------------------------------------------
  test('Locate: Result Section (after selection)', async ({ page }) => {
    // Click Home checkbox to show result
    await page.locator('label[for="tree-node-home"]').click();

    // Result section appears after selection
    const resultSection = page.locator('#result');
    await expect(resultSection).toBeVisible();
    console.log('✅ Result section located after checkbox selection');
  });

  // ----------------------------------------------------------
  // COMBINED: All Locators in One Test
  // ----------------------------------------------------------
  test('All Unique Locators - Combined Test', async ({ page }) => {
    // 1. Expand All Button
    const expandAll = page.locator('button[title="Expand all"]');
    await expect(expandAll).toBeVisible();
    await expandAll.click();
    console.log('✅ Expand All clicked');

    // 2. Home Checkbox
    const home = page.locator('label[for="tree-node-home"]');
    await expect(home).toBeVisible();
    console.log('✅ Home checkbox visible');

    // 3. Desktop Checkbox
    const desktop = page.locator('label[for="tree-node-desktop"]');
    await expect(desktop).toBeVisible();
    console.log('✅ Desktop checkbox visible');

    // 4. Downloads Checkbox
    const downloads = page.locator('label[for="tree-node-downloads"]');
    await expect(downloads).toBeVisible();
    console.log('✅ Downloads checkbox visible');

    // Click Home to trigger result
    await home.click();

    // 5. Result Section
    const result = page.locator('#result');
    await expect(result).toBeVisible();
    console.log('✅ Result section visible');
  });

});
