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
            - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjstKEO59tq-GlBpUA4ErEB1Bk9pD9wGa7jFzVNETS3wSFhiMyIVCkvt4RdQR2SUaJm7U_HkDtojUN_sUsQaBxdX_dV3B5XIFDpaFzltxlqYex6yV5uQjrf_Lf69ychi2XHZ7_7qQbFYpHR6Vcfg9s-QOjB4J4f7zCOnA2s6ymX_YmyTSSTnjz7wYEBKCqQFGXG5YYn5-OZgo07KBr5HQIF1wzIHQ9fZo-tE0Zb6x2JI-v4uP6yZY7Cxp1jp35wk6g0gswlPpkm-GLWBIOCHOzep9O-YmJJnd9P0hb8sRw5kYLT-QlPlmu4d9eePJBfufXn_nBeXTPIAzedrGxmTlR9PgznGJUY-q4t5ZskToyc9pIDBp_MwNPXWM0fOifPGwLzRVzLCdR3otnGMp8nKfuHnD0g2u3tpMUspBECdzqGrcA9J5xvjsUKEsBMKJCyWVKmw28EZCzG6qkFVYIFl_gYokB4lgyyOnjUZFURUz9_BNGqJku5ClgdgYhOrd9vPSbUNH5F2kTIo_4YInCFHhETrURn_tj2ytgM1vY1GiMBrCm4B9bVDMkzMCqwxb3g_OGCh--A55vJVbeFhYyAvif0MSjHGjg52J9oM3iqwLKdkDfeAs2UfZZWQsILazzr-I-nM87VODYih05GJljrZ6pZBq6OPdyGzvD5SvV27JJsItj83mBejM_EMk9Hsx9Xma1xpf11y3ikN5qE1H0CzFAfGmGUFSawSld95BZXMF5hzzkKCfJyARa6WEMmxlgwuFG-cMXZ8kEFFSwBrIqNTZGSNGismQ_QVqc713TCH7U6J0UGVgrHPqKwLhw6ZuXM2Q3Ejb1L_HTJS4T3L0Sl-vcJed9sUiXevEtZE0LBAJxHDaaWgv65tXPaCe3Ae1NYwx6__1LW-aaGZWOmi-Kdork7n24jM4T2ey1ZtJp9A4nd-Xa91p_Z2Cm2LelXIHMBI1H5NdUBwFufCdSv7kL4QXoP-ohIIG-1uV2zZ__MukvUZAj4IbCfJmW2bas3uhMcl4IjM_-2wUeomXeJbQKuqQEuuCmLHXmrlgapmUOGWEK8EUfvkCXju4RH1oCHT3AMscUghDRokfhYBl0x3J6YCaJwS6ydW5dsP8gDL2jhyZ0hCajzqWM4omiFKNGrMI0HR84wQqakXgmYp_5h0P5FzTSQDuD2NDi7kLQCiEDdlSm5Ci1_WW22BGsLxXxrjZLCp8g-XI8imgnJJF-no0R2fC7o3Kw1JHYoheJFIFkf1-xz8Qz_dbQni1nA-UCg9Ox5zuOzHllKYzD19U5kWQ3j9_UPo_zBKpGUudNcWMO3ZLaiQ2hEBuz-UyoqLHnWcUplVUnlbj7qhKFc729g7353HwQj3pKukzgH8tfdsat1DB93YER14_mTfWxWmsXKPNvXEMQv6m3yryoRw5nJnpZcPgLvEQojycmVWf4aOv-vzmFvPNI0XNCQxD7yhFYufw5grVU5f6rmRZuM9TNoHSgE_6cz8EUrNT2Gz7WRps2HmECYsNxjgG5F9e6qSiGytPmVzxwe-e4d24Xg_ok0chZ3kkbnnB9vSepkG6GRZeDfT0W11zc6BK-P3_UOwTVtbdAfGTWzl5rTN6_ug_bWJ0fCzSxFGAMfC6UbPuXl7cpCDZxFxPJ0-hz9wGZeO1JdWebiYCHTrbbB5LRR-tV9ijmimaqubeyJ6xQ85xo2qK6ReP1gVF_gBbNOMo4u8U4g8Ds5g7-St0nuoXdM2QMbMM1g-Jh1otvmT3_Ye4kp-Q43GKRzD4yRSzoWcFBzs1NfSZ9K8VpZSYNFUyXZ5Vv8r1Pc3sNxKZ-0VeAqaPEQYJumsuG9uCMRHw7VPsvF_kuIMr4AxtIVqPzGfYbCPA_rq8gjYtkcr_eLd392wGYw8pxwXq&sai=AMfl-YQgmKd1mNSoggtpRnOIv2sRY1CrLTiokA-ylk7C-jW-RRvFRB5QTDArsBQeJQLjkaywLdjovLcO-dOJaPgR2g6PXsenrmz6cmyg_HfTu51oDjgWNT-9ee60QU9A9VaBzf7swZZtsv9GxHdLJVKR44YWqPOuqNfmd-nmFfyxgJ_IKIj4IpS9rT1ypL8xsCYS8GyghlUkklEUPoDnCOsF3vzpAcAQQHGyA0Um695FDCBhnQ40NN1yiCgPQFl_51UE8TPut5VeKlBJ6SRic-D_CxQS4cJLDQEaPej1zt9g0bI9SEBSKpFG19h3eAyTDp95_tXu3SGO4YpzoC-pA6zEvCLK5jQhjTCap8airVQEL6rPRlGVZ4hiyscfteTTyFTFy6xBIdexI2yWzGM25sFhZFhZxaVBo5WwKU-McJrX1RAQzg2dw1S0RF5a5tX5VYzykvpYiQCOL8j-4mK0h2HLd7NTirxjqvkhK9-QPPVbqBViWWosMkDD_MQdjQuBoPrtTNRRJGSkriEBGNIqC_eE0vwhAA-iKYN4SRjbffIo4QwqtX8RfBkwCV8PWqabF8tWgfHtQjeGtjZnlm03_YnBzJ833F6-0pqi-SWMttZs7bT8uyPLJKuoWdyLODCM3y4ORlCqbegZe1LOEHaEiikRdtt_CcCkwToUOug6AJYUhQjSBXSBaXrJIXhE6KY5HKRjKd0tOcEiAiPpF44obCPTEOgks7S0ejpldLDnLjwuYeBej0vw8uau-t7GM8V7Y1NIIPLgxyt0eYIGEX95l-I1rnWwfBaGvY9PUxiG3rlgCxyxXyibh7bUVVW_H9EnVZU3hXBIEAyd298LwuNvLVbokgasns9-9u02bKgMFx6J6z2Ut_fzn7MCwNNVmQ21kUWByVaQEtXMApRy6XtgtaCicqmjYSqGTk4ueV-AU8j8Rn63KfIZQJloTHc1Frtczjh_Ix2GSIcVyJIvmGNd_NPN0qQA28P8PVWTW2iWXa5GnRM--6w&sig=Cg0ArKJSzFvUqV273Ypj&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9iYWphamdlbmVyYWxpbnN1cmFuY2UuY29t&urlfix=1&adurl=https://www.bajajgeneralinsurance.com/health-insurance-plans.html%3Futm_source%3Drtb%26utm_medium%3DDisplay_CPM%26utm_campaign%3Dbranding_dwao_2026_dv360_display_healthinsurance3%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D23820248059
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