// ============================================================
// TASK 1: Locate Elements - https://demoqa.com/text-box
// Demonstrates all locator strategies
// ============================================================

const { test, expect } = require('@playwright/test');

test.describe('Task 1 - Locator Strategies on demoqa.com/text-box', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');
  });

  // ----------------------------------------------------------
  // 1. getByRole()
  // ----------------------------------------------------------
  test('Locator 1: getByRole()', async ({ page }) => {
    // Locate the Submit button by its role
    const submitBtn = page.getByRole('button', { name: 'Submit' });
    await expect(submitBtn).toBeVisible();
    console.log('✅ getByRole() - Submit button found');
  });

  // ----------------------------------------------------------
  // 2. getByLabel()
  // ----------------------------------------------------------
  test('Locator 2: getByLabel()', async ({ page }) => {
    // Locate Full Name input by its label
    const fullNameInput = page.getByLabel('Full Name');
    await expect(fullNameInput).toBeVisible();
    await fullNameInput.fill('Rama Raju');
    console.log('✅ getByLabel() - Full Name input found and filled');
  });

  // ----------------------------------------------------------
  // 3. getByPlaceholder()
  // ----------------------------------------------------------
  test('Locator 3: getByPlaceholder()', async ({ page }) => {
    // Locate Email input by placeholder text
    const emailInput = page.getByPlaceholder('name@example.com');
    await expect(emailInput).toBeVisible();
    await emailInput.fill('ramaraju@example.com');
    console.log('✅ getByPlaceholder() - Email input found and filled');
  });

  // ----------------------------------------------------------
  // 4. getByText()
  // ----------------------------------------------------------
  test('Locator 4: getByText()', async ({ page }) => {
    // Locate heading by its text content
    const heading = page.getByText('Text Box');
    await expect(heading).toBeVisible();
    console.log('✅ getByText() - "Text Box" heading found');
  });

  // ----------------------------------------------------------
  // 5. locator() - General locator
  // ----------------------------------------------------------
  test('Locator 5: locator()', async ({ page }) => {
    // Locate Current Address textarea using general locator
    const currentAddress = page.locator('#currentAddress');
    await expect(currentAddress).toBeVisible();
    await currentAddress.fill('123 Main Street, Chennai');
    console.log('✅ locator() - Current Address textarea found and filled');
  });

  // ----------------------------------------------------------
  // 6. CSS Selector
  // ----------------------------------------------------------
  test('Locator 6: CSS Selector', async ({ page }) => {
    // Locate Permanent Address using CSS selector
    const permanentAddress = page.locator('textarea#permanentAddress');
    await expect(permanentAddress).toBeVisible();
    await permanentAddress.fill('456 Park Avenue, Chennai');
    console.log('✅ CSS Selector - Permanent Address textarea found and filled');
  });

  // ----------------------------------------------------------
  // 7. XPath
  // ----------------------------------------------------------
  test('Locator 7: XPath', async ({ page }) => {
    // Locate Full Name input using XPath
    const fullNameXPath = page.locator('//input[@id="userName"]');
    await expect(fullNameXPath).toBeVisible();
    await fullNameXPath.fill('XPath User');
    console.log('✅ XPath - Full Name input found via XPath');
  });

  // ----------------------------------------------------------
  // BONUS: All Locators Combined in One Flow
  // ----------------------------------------------------------
  test('All Locators Combined - Full Form Fill', async ({ page }) => {
    // getByLabel()
    await page.getByLabel('Full Name').fill('Rama Raju Venkata');

    // getByPlaceholder()
    await page.getByPlaceholder('name@example.com').fill('ramaraju@test.com');

    // locator() with CSS ID
    await page.locator('#currentAddress').fill('Chennai, Tamil Nadu');

    // CSS Selector
    await page.locator('textarea#permanentAddress').fill('Hyderabad, Telangana');

    // getByRole()
    await page.getByRole('button', { name: 'Submit' }).click();

    // XPath - Verify output
    const outputName = page.locator('//p[@id="name"]');
    await expect(outputName).toContainText('Rama Raju Venkata');

    // getByText() - Verify email in output
    const outputEmail = page.locator('#email');
    await expect(outputEmail).toContainText('ramaraju@test.com');

    console.log('✅ All locators combined - Form submitted and verified!');
  });

});
