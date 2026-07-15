# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: part2-page-actions\page-actions.spec.js >> Part 2 - Page Actions on demoqa.com >> Scenario 2 - Check Box: Expand, Select, Verify
- Location: tests\part2-page-actions\page-actions.spec.js:52:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button[title="Expand all"]')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
      - img [ref=e5]
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e14] [cursor=pointer]:
          - generic [ref=e15]:
            - img [ref=e17]
            - text: Elements
          - img [ref=e22]
        - list [ref=e25]:
          - listitem [ref=e26] [cursor=pointer]:
            - link "Text Box" [ref=e27]:
              - /url: /text-box
              - img [ref=e28]
              - text: Text Box
          - listitem [ref=e30] [cursor=pointer]:
            - link "Check Box" [ref=e31]:
              - /url: /checkbox
              - img [ref=e32]
              - text: Check Box
          - listitem [ref=e34] [cursor=pointer]:
            - link "Radio Button" [ref=e35]:
              - /url: /radio-button
              - img [ref=e36]
              - text: Radio Button
          - listitem [ref=e38] [cursor=pointer]:
            - link "Web Tables" [ref=e39]:
              - /url: /webtables
              - img [ref=e40]
              - text: Web Tables
          - listitem [ref=e42] [cursor=pointer]:
            - link "Buttons" [ref=e43]:
              - /url: /buttons
              - img [ref=e44]
              - text: Buttons
          - listitem [ref=e46] [cursor=pointer]:
            - link "Links" [ref=e47]:
              - /url: /links
              - img [ref=e48]
              - text: Links
          - listitem [ref=e50] [cursor=pointer]:
            - link "Broken Links - Images" [ref=e51]:
              - /url: /broken
              - img [ref=e52]
              - text: Broken Links - Images
          - listitem [ref=e54] [cursor=pointer]:
            - link "Upload and Download" [ref=e55]:
              - /url: /upload-download
              - img [ref=e56]
              - text: Upload and Download
          - listitem [ref=e58] [cursor=pointer]:
            - link "Dynamic Properties" [ref=e59]:
              - /url: /dynamic-properties
              - img [ref=e60]
              - text: Dynamic Properties
      - generic [ref=e64] [cursor=pointer]:
        - generic [ref=e65]:
          - img [ref=e67]
          - text: Forms
        - img [ref=e73]
      - generic [ref=e77] [cursor=pointer]:
        - generic [ref=e78]:
          - img [ref=e80]
          - text: Alerts, Frame & Windows
        - img [ref=e85]
      - generic [ref=e89] [cursor=pointer]:
        - generic [ref=e90]:
          - img [ref=e92]
          - text: Widgets
        - img [ref=e98]
      - generic [ref=e102] [cursor=pointer]:
        - generic [ref=e103]:
          - img [ref=e105]
          - text: Interactions
        - img [ref=e110]
      - generic [ref=e114] [cursor=pointer]:
        - generic [ref=e115]:
          - img [ref=e117]
          - text: Book Store Application
        - img [ref=e122]
    - generic [ref=e124]:
      - heading "Check Box" [level=1] [ref=e125]
      - generic [ref=e127]:
        - generic:
          - textbox "for screen reader"
        - tree [ref=e128]:
          - treeitem "Select Home Home" [ref=e132]:
            - checkbox "Select Home" [ref=e134] [cursor=pointer]
            - generic "Home" [ref=e135] [cursor=pointer]:
              - generic [ref=e137]: Home
      - iframe [ref=e141]:
        - generic [ref=f7e2]:
          - link "Advertisement" [ref=f7e4] [cursor=pointer]:
            - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjssPOkZZ3FEEMiGzb7zuUFM9HX-L5-t7TyM5tqPjpa2pgx6p1MA9GyKO_F1029NoG6cPTr6N6fpcdUsIIk5jq4h4Y_whg1YWu5ui79jjzT9qGohT0F6etYjeGri7a3KpFZHXWNDsOBVqoWmizrnaUX7vRANH5WWiMxrh4TMetuttac_1nDR6wCSTR7lFJcnN7WrPikl-TLi0lA9_fAAav9kuWpGqvusEKxbBSm45fEI-KjBBKLOC5ce_PhQZ7NDStR5oBO-SWtXVRNJvho9af8oFzhIK5xFkp2r0VFOYHcZllRx00Bb7XC6ZjHTWGTWMtJnaUGRphhFSZt0oSTv5hm-3YwLLU58qIxBbCKKn7j6EFQku0iWRTlRpv8v6Xx2fV72Wgqqkiybiq1N46X_hpzFDQzjsMuW0o0Ns9chQVwacdQ0DF_QBgd0J5ZEdaSo5mfvQazXqYJIvqsSZmibGUQ6e_F1HVCg4U_r5v5IwnKiq9k5OLXPpS8cec0oS-WQR8JfOizAH1dM_WyPf56CEJAPnuVRJ__US40Rg4si7DCg_GDn1SnRYWlTkaLEJZWZLkV_YpCXcw02x0S-bRWxgYB5XQTA-P5KXChJqb__3UhqKh-nS6t5WC6UPxMLfD1nI5uV2Lvmx1zFyRJtDe4VNjNAUAnYo4K4-84G4e7_F-IZ-O-5iWEajyA6U7i6XYh3zQiJ_o8ZTyYX46ssDje84t1yLCLocPoVdpZxrwrmYmnJgunE63UX9nirxn3p_AhLRmH378J53L6Xm3p_1kffYn5YGDmqcMe5HjCaSh9Z5mtwnN7NA0d4CR6kFfPMYRf5i6iDr8Ox0A4Ra2mKWCpM5nhz4OfzVAfoFMrPWaeuRwrr3iL4iwAeiXEOyeO4Dl4slNzNeGl4b6jqO1wY472c1vJBjEdb1NkoB4mfFLL-O203v4kKXQQ9nXYMz88tUOlljgpDoUkJQEfz1tBkTnSiQJygXwxgKLJWbgiNffLFcmd1fMctn9SGdpByaWjEs0C7e3NBzZCd0ZwGuemOtlbqSMF-zwgxzlDfex6RLRH3j1keOCu3gTC-ExSeCUwnofSXha6StQltOvfhjwiC3p5cMbby4-1Ix3qENF8vNffUxcrMI62TW8VNi3nbWCv3YF7qczKg4rGAMdcCRLIJ-kq4CAFiQsjLJ3sc_16Dgo_DY4jGOYcKahjoJlFLx9E-UZxk_3DBTPx6E0SvtOA1hxfLKVuyhhMZ9k9fq0636_TWmQW442Le36moX02G9FBmbPKqlw33jRxWijb7QeDw1uX2OjVABy2DBsAS2sIV2jt6onpdf5EyuczZlqI2qDtYDSzTzB1iSgDM3NKUIVKZ0D1MLZkQLvL6LG1OtmdVWcsiCQm_Mn_GXFWbUXQxMZj1ilyw_9RuX_HTRgYKMNnMizybdUK1mTjwwpOfQgMwQn45Pxs2C3csxRnADLa1CYU1UXQjiozWsHUQ2aoqCHfe_LfafkpGLgCVEcRfLuM4jrvCU9QSSrg4gNcevi0eVUhJK_ZTU8VbkczgmfzKknE1l4-qHlh_ne7mgrzEBa_y7C-jQ-FQLgJiI4w_Z1dkK7grfYnn3HsyicN7B89OqJGILYkHEqcEQQ9ChjTDXrmqlZYC7xPAVRQI5C5yu5RYoAARWdv8F1cdVmUE5hvDZ9yzCzJZacYudUn5OEIQG6FdtGopbZxg-z4cqBl_8N9ig5m5fpVNRsfzzEVTPKBAVCXwhC9EaPw-wN3JR_GE8iCbq-bno3EXi-nJJ2zshNC4E4exm1VyY-QJjDbgnnRWH86F1qknDSerJ4_BznG53AcRqx_xn1xj1_wQfkr2npWuaFZJX0dtgvbBYMW9RuZoI_C11LKA5E7DmfXdGsmMv8KymU9n2HvnXAIhDmCm5tteGx6VP6mc51FHPLZFU8s2PUw&sai=AMfl-YTZYGko5f0O4he4jrsCLxXboSVUz0pWeeQPl7RQAkoU6-gjmGj-1n8l0_soMkey1yV2IOSagZcyZewakEVTll1i7kSjhonrSDZn-QB4UvZv54KfTQJ_e5AL-Q6RdlxBukoaD0RZAdKF_12priL3GobYBLtvepN_ZTm-JrmO6_VXTQLzdhyVIDlrNZ0N1G88Jsor6JLv0pnXj_3EBK-i2DQlcjhNeWKsIZozT63MwKBJb61xKQ91OhWWT996A8DLdBTM0fAYFNWfptn0pjvEy2CXzw6bvVZyT3MYJoil16yL5Aha5e01ACKqkDB5oK-yyij86h6_hVxHc0EM94n1bx9amy5MC8P4o1tp4cbi7Io7gV67N3_ZX24uM6RwIOeUyQlfbrn1_usz6k3m2pYbWMocUT7w-UImurDQeY_ByUq59xwo1CgY4z10r8vuMGrOelMN7lGnnAgp9NCiiN-1zA22dh4q24WluEiinPJOxoW4_wRc1myOcMviFJgNWc8GDyBGf_bvClKPaKDAZpcF-o0-6vFZWMbQMHRffeay7-_ALnfeGSn-6gQUPMVt7Z4mbotnphBojrjOB9uFFeJKtZkR22Yxmh-d9ZJD7KezBcB-BnmsdZ4KUPjiW2o8QysNC-eF4qBfqzqtMHZb3UY9UQbw4132tHLsyErsFHqm_8sPtK1AWT8QTFnIk-VyDDo7yP_Qt3kWqAe703YVgczvQSg_AZx3Y0_p0cAAj9I5WhH7X8sPR9b1hcd97WA-_YxUhx4v4mtaruS-y8Uj-u7ii7078mD1_bMBr0ArqiWZ6ej_WhZ1mnaZHxDzWR3JpthG8K5Ng5YDyEAFdS9WoKcn4c52LmpK2UJtNUBVOUpZGTSNKdjeGhVGTND0sFN6HuFbhXu6lpBiOwAHFLrNM235gqkk4nkyrhRVwNsPyJQFVc2R5gCRAm-UthYc9yhfi7fA_lYKGS7mdNmBZHj-eU70NXfyBa-YiXlfomrsksL--wOheC4&sig=Cg0ArKJSzBhHyhM_NQUY&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9iYWphamdlbmVyYWxpbnN1cmFuY2UuY29t&urlfix=1&adurl=https://www.bajajgeneralinsurance.com/health-insurance-plans.html%3Futm_source%3Drtb%26utm_medium%3DDisplay_CPM%26utm_campaign%3Dbranding_dwao_2026_dv360_display_healthinsurance3%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D23820248059
            - img "Advertisement" [ref=f7e5]
          - generic [ref=f7e6]:
            - generic:
              - img [ref=f7e10] [cursor=pointer]
              - button [ref=f7e12] [cursor=pointer]:
                - img [ref=f7e13]
  - contentinfo [ref=e147]:
    - generic [ref=e148]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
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
  21  |     await page.getByLabel('Full Name').fill('Rama Raju Venkata Penmatsa');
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
> 56  |     await page.locator('button[title="Expand all"]').click();
      |                                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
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
  122 | 
  123 | });
  124 | 
```