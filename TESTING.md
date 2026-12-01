# Browser system tests

The Playwright suite drives the React application in Chromium and talks to a real ScheduleSpark API backed by a dedicated MongoDB database. The API and Vite servers are started by Playwright; no Google credentials are needed.

## Prerequisites

- Node.js and npm
- .NET 10 SDK
- A MongoDB server reserved for browser testing
- Chromium installed with Playwright

The suite only uses the `schedulespark_e2e` database. Do not point the connection string at a shared production database. Each run creates a random Fall and Spring semester, course offerings, instructors, and rooms, then removes the semester and resources during teardown. Course catalog entries use unique course codes in this dedicated database.

## Run from PowerShell

Start a dedicated MongoDB instance first. With the project Compose file, run `docker compose up -d mongo` from `ScheduleSpark/ScheduleSpark.Api`. Then run:

```powershell
cd .\course_scheduler
npm install
npx playwright install chromium
$env:SCHEDULESPARK_E2E_MONGODB_CONNECTION = 'mongodb://localhost:27017'
npm run test:e2e
```

Playwright builds and starts an isolated API copy at `http://localhost:8081` and the frontend at `http://127.0.0.1:5173`. The API uses the dedicated `schedulespark_e2e` database and a test-only authentication handler. That handler is enabled only when both `ASPNETCORE_ENVIRONMENT=Testing` and `ScheduleSpark__E2EAuthentication=true` are set by the Playwright API server. Normal local API runs continue to require JWT authentication; Production does not enable this handler.

Google credentials are not stored or required. The browser test fixture establishes an in-browser test session, and the isolated API test authentication handler accepts requests only in the explicitly configured Testing environment.

## Commands

```powershell
npm run test:e2e
npm run test:e2e:headed
npm run test:e2e:report
npx playwright test tests/system/schedule-generation.spec.js
npx playwright test -g "PlannerCanGenerateDraft"
```

Set `PLAYWRIGHT_BASE_URL` to use a different frontend URL. The configured API port remains 8081. The HTML report is written to `playwright-report`; failure screenshots, videos, and traces are written under `test-results`.

## Milestone 5 traceability

| Milestone test ID | Test name | Test file | Coverage |
|---|---|---|---|
| ST-01 | PlannerCanLoadWorkspace | `tests/system/workspace.spec.js` | Loads offerings, instructors, rooms, constraints; checks browser errors |
| ST-02 | PlannerCanGenerateDraft | `tests/system/schedule-generation.spec.js` | Generates and displays an assignment and success status |
| ST-03 | PlannerCanValidateDraft | `tests/system/schedule-generation.spec.js` | Detects room overlap and displays affected courses and guidance |
| ST-04 | PlannerCanSaveAndOpenDraft | `tests/system/schedule-generation.spec.js` | Saves and reopens a generated draft |
| ST-05 | PlannerCanSwitchPlanningTabs | `tests/system/workspace.spec.js` | Navigates workspace sections and browser history |
| ST-06 | PlannerCanSearchOfferings | `tests/system/workspace.spec.js` | Searches by course code/title and verifies the empty state |
| ST-07 | PlannerCanEditAssignmentWithModal | `tests/system/schedule-generation.spec.js` | Edits and validates an assignment in the modal |
| ST-08 | InvalidAssignmentShowsConflict | `tests/system/schedule-generation.spec.js` | Keeps the modal open and shows a capacity conflict |
| ST-09 | ApprovedSchedulingBlocksAreUsed | `tests/system/schedule-generation.spec.js` | Verifies only configured time blocks are selectable |
| ST-10 | PlannerCanImportValidWorkbook | `tests/system/import-center.spec.js` | Previews and confirms a valid CSV import |
| ST-11 | InvalidWorkbookShowsValidationErrors | `tests/system/import-center.spec.js` | Shows missing-column and duplicate-email errors |
| ST-12 | PlannerCanSwitchSemester | `tests/system/workspace.spec.js` | Switches between isolated semester offerings |

ST-13 was not added because this checkout stores one day and time block per scheduled section; it does not implement multi-day course meetings. Lab-specific sample data was omitted because labs were removed from the project.
