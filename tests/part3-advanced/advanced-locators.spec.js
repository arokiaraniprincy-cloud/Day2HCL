// ============================================================
// PART 3: Advanced Locator Practice
// Visit: https://the-internet.herokuapp.com/
// A. Add/Remove Elements
// B. Checkbox Page
// C. Dropdown
// ============================================================

const { test, expect } = require('@playwright/test');

test.describe('Part 3 - Advanced Locator Practice on the-internet.herokuapp.com', () => {

  // ----------------------------------------------------------
  // A. Add/Remove Elements
  // ----------------------------------------------------------
  test('A - Add/Remove Elements: Add 5, Delete 3, Verify 2 Remain', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

    // Click "Add Element" 5 times
    for (let i = 0; i < 5; i++) {
      await page.getByRole('button', { name: 'Add Element' }).click();
    }

    // Verify 5 Delete buttons are present
    const deleteButtons = page.locator('button.added-manually');
    await expect(deleteButtons).toHaveCount(5);
    console.log('✅ 5 Delete buttons added');

    // Delete 3 buttons (click first 3)
    for (let i = 0; i < 3; i++) {
      await deleteButtons.first().click();
    }

    // Verify 2 buttons remain
    await expect(deleteButtons).toHaveCount(2);
    console.log('✅ 3 deleted — 2 Delete buttons remain');
  });

  // ----------------------------------------------------------
  // B. Checkbox Page
  // ----------------------------------------------------------
  test('B - Checkbox Page: Select Both and Verify Checked', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    // Get both checkboxes
    const checkboxes = page.locator('input[type="checkbox"]');
    await expect(checkboxes).toHaveCount(2);

    const checkbox1 = checkboxes.nth(0);
    const checkbox2 = checkboxes.nth(1);

    // Checkbox 1 is unchecked by default — check it
    if (!(await checkbox1.isChecked())) {
      await checkbox1.check();
    }

    // Checkbox 2 is checked by default — ensure it stays checked
    if (!(await checkbox2.isChecked())) {
      await checkbox2.check();
    }

    // Verify both are checked
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).toBeChecked();

    console.log('✅ Both checkboxes are checked and verified!');
  });

  // ----------------------------------------------------------
  // C. Dropdown
  // ----------------------------------------------------------
  test('C - Dropdown: Select Option 1, then Option 2, Verify', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');

    // Select Option 1
    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    const selectedText1 = await dropdown.locator('option:checked').textContent();
    expect(selectedText1?.trim()).toBe('Option 1');
    console.log(`✅ Selected: ${selectedText1?.trim()}`);

    // Select Option 2
    await dropdown.selectOption('2');
    await expect(dropdown).toHaveValue('2');
    const selectedText2 = await dropdown.locator('option:checked').textContent();
    expect(selectedText2?.trim()).toBe('Option 2');
    console.log(`✅ Selected: ${selectedText2?.trim()}`);

    console.log('✅ Dropdown selections verified!');
  });

  // ----------------------------------------------------------
  // COMBINED: All Three Scenarios in Sequence
  // ----------------------------------------------------------
  test('Part 3 - Full Run: Add/Remove + Checkboxes + Dropdown', async ({ page }) => {

    // --- A. Add/Remove Elements ---
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
    const addBtn = page.getByRole('button', { name: 'Add Element' });

    for (let i = 0; i < 5; i++) await addBtn.click();

    const deleteButtons = page.locator('button.added-manually');
    await expect(deleteButtons).toHaveCount(5);

    for (let i = 0; i < 3; i++) await deleteButtons.first().click();

    await expect(deleteButtons).toHaveCount(2);
    console.log('✅ A - Add/Remove: 5 added, 3 deleted, 2 remain');

    // --- B. Checkboxes ---
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    const checkboxes = page.locator('input[type="checkbox"]');
    const cb1 = checkboxes.nth(0);
    const cb2 = checkboxes.nth(1);

    if (!(await cb1.isChecked())) await cb1.check();
    if (!(await cb2.isChecked())) await cb2.check();

    await expect(cb1).toBeChecked();
    await expect(cb2).toBeChecked();
    console.log('✅ B - Checkboxes: Both checked and verified');

    // --- C. Dropdown ---
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    const dropdown = page.locator('#dropdown');

    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    console.log('✅ C - Dropdown: Option 1 selected');

    await dropdown.selectOption('2');
    await expect(dropdown).toHaveValue('2');
    console.log('✅ C - Dropdown: Option 2 selected');

    console.log('\n🎉 Part 3 - Full Run Complete!');
  });

});
