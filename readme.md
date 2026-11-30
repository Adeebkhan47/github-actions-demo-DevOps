# Task Tracker — GitHub Actions CI Demo

A small, beginner-friendly **Task Tracker** web app built with vanilla HTML, CSS, and JavaScript (ES modules) and bundled with Vite. It is designed as a clean demo project for learning GitHub Actions Continuous Integration (CI).

## Features

- Add, complete, and delete tasks
- Filter tasks by **All**, **Active**, and **Completed**
- Live active task counter (e.g. `3 tasks left`)
- Automatic persistence in `localStorage`

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Scripts & GitHub Actions Jobs

| npm Script | Command | GitHub Actions Job |
| :--- | :--- | :--- |
| `dev` | `vite` | *(Local development only)* |
| `test` | `node --test` | **Testing** — runs unit tests for `src/tasks.js` |
| `lint` | `eslint src tests` | **Linting** — checks code quality and catches unused variables |
| `audit` | `npm audit --audit-level=high` | **Security** — scans dependencies for high/critical vulnerabilities |
| `build` | `vite build` | **Build** — bundles the production app into `dist/` |

## Demo tip

Want to show students how GitHub Actions catches mistakes automatically? Try breaking CI on purpose with either of these quick changes:

1. **Make the Testing job fail:**
   Open `tests/tasks.test.js` and change one expected value (for example, change `assert.equal(countActive(sample), 2)` to `assert.equal(countActive(sample), 99)`).
   - **What the Actions tab shows:** The **Testing** job turns red with a failed `npm test` step, and the log prints the exact assertion mismatch (`Expected: 99`, `Actual: 2`) along with the test name and file line.

2. **Make the Linting job fail:**
   Open `src/main.js` and add an unused variable (for example, `const unusedDemo = 123;`).
   - **What the Actions tab shows:** The **Linting** job turns red with a failed `npm run lint` step, and ESLint prints the file path, line number, and the `no-unused-vars` error (`'unusedDemo' is assigned a value but never used`).

