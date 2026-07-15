# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: part2-page-actions\page-actions.spec.js >> Part 2 - Page Actions on demoqa.com >> Scenario 1 - Text Box: Fill and Verify
- Location: tests\part2-page-actions\page-actions.spec.js:16:3

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for getByLabel('Full Name')

```

# Test source

```ts
  1   | // ============================================================
  2   | // PART 2: Page Actions - https://demoqa.com
  3   | // Scenario 1: Text Box
  4   | // Scenario 2: Check Box
  5   | // Scenario 3: Radio Button
  6   | // Scenario 4: Buttons
  7   | // ============================================================
  8   | 
  9   | const { test, expect } = require('@playwright/test');
  10  | 
  11  | test.describe('Part 2 - Page Actions on demoqa.com', () => {
  12  | 
  13  |   // ----------------------------------------------------------
  14  |   // SCENARIO 1: Text Box
  15  |   // ----------------------------------------------------------
  16  |   test('Scenario 1 - Text Box: Fill and Verify', async ({ page }) => {
  17  |     // Navigate to Elements > Text Box
  18  |     await page.goto('https://demoqa.com/text-box');
  19  | 
  20  |     // Enter Full Name
> 21  |     await page.getByLabel('Full Name').fill('Rama Raju Venkata Penmatsa');
      |                                        ^ Error: locator.fill: Target page, context or browser has been closed
  22  | 
  23  |     // Enter Email
  24  |     await page.getByPlaceholder('name@example.com').fill('ramaraju@demoqa.com');
  25  | 
  26  |     // Enter Current Address
  27  |     await page.locator('#currentAddress').fill('123 Anna Nagar, Chennai - 600040');
  28  | 
  29  |     // Enter Permanent Address
  30  |     await page.locator('#permanentAddress').fill('456 Banjara Hills, Hyderabad - 500034');
  31  | 
  32  |     // Click Submit
  33  |     await page.getByRole('button', { name: 'Submit' }).click();
  34  | 
  35  |     // Verify submitted information
  36  |     const outputName    = page.locator('#name');
  37  |     const outputEmail   = page.locator('#email');
  38  |     const outputCurrent = page.locator('#currentAddress.mb-1');
  39  |     const outputPerm    = page.locator('#permanentAddress.mb-1');
  40  | 
  41  |     await expect(outputName).toContainText('Rama Raju Venkata Penmatsa');
  42  |     await expect(outputEmail).toContainText('ramaraju@demoqa.com');
  43  |     await expect(outputCurrent).toContainText('123 Anna Nagar, Chennai - 600040');
  44  |     await expect(outputPerm).toContainText('456 Banjara Hills, Hyderabad - 500034');
  45  | 
  46  |     console.log('✅ Scenario 1 - Text Box form submitted and verified!');
  47  |   });
  48  | 
  49  |   // ----------------------------------------------------------
  50  |   // SCENARIO 2: Check Box
  51  |   // ----------------------------------------------------------
  52  |   test('Scenario 2 - Check Box: Expand, Select, Verify', async ({ page }) => {
  53  |     await page.goto('https://demoqa.com/checkbox');
  54  | 
  55  |     // Expand all folders
  56  |     await page.locator('button[title="Expand all"]').click();
  57  | 
  58  |     // Select Desktop
  59  |     await page.locator('label[for="tree-node-desktop"]').click();
  60  |     await expect(page.locator('#result')).toBeVisible();
  61  |     console.log('✅ Desktop selected');
  62  | 
  63  |     // Deselect and select Documents
  64  |     await page.locator('label[for="tree-node-desktop"]').click(); // deselect
  65  |     await page.locator('label[for="tree-node-documents"]').click();
  66  |     await expect(page.locator('#result')).toBeVisible();
  67  |     console.log('✅ Documents selected');
  68  | 
  69  |     // Deselect and select Downloads
  70  |     await page.locator('label[for="tree-node-documents"]').click(); // deselect
  71  |     await page.locator('label[for="tree-node-downloads"]').click();
  72  |     await expect(page.locator('#result')).toBeVisible();
  73  |     console.log('✅ Downloads selected');
  74  | 
  75  |     // Verify success message contains selected item
  76  |     const result = page.locator('#result');
  77  |     await expect(result).toContainText('downloads');
  78  | 
  79  |     console.log('✅ Scenario 2 - Checkbox selections verified!');
  80  |   });
  81  | 
  82  |   // ----------------------------------------------------------
  83  |   // SCENARIO 3: Radio Button
  84  |   // ----------------------------------------------------------
  85  |   test('Scenario 3 - Radio Button: Select Yes and Verify', async ({ page }) => {
  86  |     await page.goto('https://demoqa.com/radio-button');
  87  | 
  88  |     // Select "Yes" radio button (label click since input is hidden)
  89  |     await page.locator('label[for="yesRadio"]').click();
  90  | 
  91  |     // Verify the displayed message
  92  |     const successMsg = page.locator('.mt-3 span.text-success');
  93  |     await expect(successMsg).toBeVisible();
  94  |     await expect(successMsg).toHaveText('Yes');
  95  | 
  96  |     console.log('✅ Scenario 3 - Radio Button "Yes" selected and verified!');
  97  |   });
  98  | 
  99  |   // ----------------------------------------------------------
  100 |   // SCENARIO 4: Buttons
  101 |   // ----------------------------------------------------------
  102 |   test('Scenario 4 - Buttons: Double Click, Right Click, Dynamic Click', async ({ page }) => {
  103 |     await page.goto('https://demoqa.com/buttons');
  104 | 
  105 |     // Double Click
  106 |     await page.dblclick('#doubleClickBtn');
  107 |     await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');
  108 |     console.log('✅ Double Click verified');
  109 | 
  110 |     // Right Click
  111 |     await page.click('#rightClickBtn', { button: 'right' });
  112 |     await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');
  113 |     console.log('✅ Right Click verified');
  114 | 
  115 |     // Dynamic Click - locate by text since button has no unique ID
  116 |     await page.getByRole('button', { name: 'Click Me', exact: true }).last().click();
  117 |     await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');
  118 |     console.log('✅ Dynamic Click verified');
  119 | 
  120 |     console.log('✅ Scenario 4 - All button actions verified!');
  121 |   });
```