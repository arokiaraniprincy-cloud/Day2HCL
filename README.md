# Playwright Automation Tasks

## Folder Structure

```
PlaywrightTasks/
├── playwright.config.js
├── package.json
├── README.md
└── tests/
    ├── task1-locators/
    │   └── locators.spec.js           ← Task 1: All 7 Locator Strategies
    ├── task2-unique-locators/
    │   └── checkbox-locators.spec.js  ← Task 2: Unique Locators (Checkbox page)
    ├── part2-page-actions/
    │   └── page-actions.spec.js       ← Part 2: Text Box, Checkbox, Radio, Buttons
    └── part3-advanced/
        └── advanced-locators.spec.js  ← Part 3: Add/Remove, Checkboxes, Dropdown
```

---

## Setup

```bash
cd PlaywrightTasks
npm install
npx playwright install
```

---

## Run Tests

```bash
# Run ALL tests
npm test

# Run Task 1 only
npm run test:task1

# Run Task 2 only
npm run test:task2

# Run Part 2 only
npm run test:part2

# Run Part 3 only
npm run test:part3

# View HTML Report
npm run report
```

---

## Locator Strategies Used (Task 1)

| Strategy         | Example Used                              |
|------------------|-------------------------------------------|
| getByRole()      | Submit button                             |
| getByLabel()     | Full Name input                           |
| getByPlaceholder()| Email input                              |
| getByText()      | "Text Box" heading                        |
| locator()        | Current Address (#currentAddress)         |
| CSS Selector     | textarea#permanentAddress                 |
| XPath            | //input[@id="userName"]                   |

---

## Test Sites

- https://demoqa.com/text-box
- https://demoqa.com/checkbox
- https://demoqa.com
- https://the-internet.herokuapp.com/
