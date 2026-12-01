import { defineConfig, devices } from '@playwright/test'

const apiUrl = 'http://localhost:8081'
const frontendUrl = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:5173'
const mongoConnection = process.env.SCHEDULESPARK_E2E_MONGODB_CONNECTION

if (!mongoConnection) {
  throw new Error(
    'Set SCHEDULESPARK_E2E_MONGODB_CONNECTION to a MongoDB server reserved for browser tests. The suite uses the schedulespark_e2e database.',
  )
}

export default defineConfig({
  testDir: './tests/system',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  timeout: 30_000,
  expect: { timeout: 7_000 },
  use: {
    baseURL: frontendUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run e2e:api',
      url: `${apiUrl}/health`,
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        ASPNETCORE_ENVIRONMENT: 'Testing',
        MongoDb__ConnectionString: mongoConnection,
        MongoDb__DatabaseName: 'schedulespark_e2e',
        ScheduleSpark__E2EAuthentication: 'true',
        FrontendOrigins__0: frontendUrl,
        Session__SigningKey: 'ScheduleSpark Playwright test-only signing key. Never use outside tests.',
        Session__Issuer: 'ScheduleSpark.E2E',
        Session__Audience: 'ScheduleSpark.E2E',
      },
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort',
      url: frontendUrl,
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        VITE_API_BASE_URL: apiUrl,
        VITE_GOOGLE_CLIENT_ID: 'schedulespark-playwright-test.apps.googleusercontent.com',
      },
    },
  ],
})
