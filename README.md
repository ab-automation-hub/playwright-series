# Playwright 2026 (ABAutomationHub)

Code for the Playwright series on the ABAutomationHub YouTube channel.

## Setup

You need Node.js installed.

```bash
git clone https://github.com/ab-automation-hub/playwright-series.git
cd playwright-series
npm install
npx playwright install
```

## What is in this repo

| Folder / file | Video | What it is |
| --- | --- | --- |
| `tests/example.spec.ts` | What is Playwright? Complete Beginner Intro | The first test Playwright creates when you install it |
| `ts-practice/basics.ts` | JavaScript and TypeScript for Playwright (Beginner Crash Course) | Variables, types, strings, arrays, loops, objects, destructuring (uncomment one block at a time) |
| `ts-practice/functions.ts` | TypeScript for Playwright | Functions, return types, arrow functions, `forEach` |
| `ts-practice/async.ts` | TypeScript for Playwright | What changes with and without `await` |
| `tests/practice.html` | Playwright Locators for Beginners | The practice page used in the locators video (use this for the homework) |
| `tests/locators.spec.ts` | Playwright Locators for Beginners | `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`, strict mode, `filter` |

## Run the code

TypeScript practice files (Node 22 or newer):

```bash
node ts-practice/basics.ts
node ts-practice/functions.ts
node ts-practice/async.ts
```

Locator tests, Chrome only:

```bash
npx playwright test locators --project=chromium
```

You will see **3 passed and 1 failed**. The test `two Delete buttons` fails on purpose. It shows the strict mode error you get when a locator finds two elements. The test after it shows the fix.

All tests in all three browsers:

```bash
npx playwright test
```

## Homework from the locators video

Open `tests/practice.html` and write one test that:

1. Fills the Email field
2. Clicks the Delete button in the **Report A** row using `filter`

Tip: the Email field on the practice page has a proper `<label>`, so `getByLabel('Email')` is the better choice here. Use `getByPlaceholder` only when a field has no label, because placeholder text disappears once you start typing.

Post your code in the YouTube comments.
