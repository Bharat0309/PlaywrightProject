import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration file for the Hybrid Test Automation Framework.
 * See https://playwright.dev/docs/test-configuration for more details.
 */
export default defineConfig({
  // Directory where tests are located
  testDir: './tests',

  // Maximum time one test can run for (30 seconds)
  timeout: 30 * 1000,

  // Assertion timeout (5 seconds)
  expect: {
    timeout: 5000,
  },

  // Run all tests in parallel
  fullyParallel: true,

  // Fail the build on CI if test.only is left in the code
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI or locally (0 retries locally for speed, 2 on CI)
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 1 : undefined,

  // Reporters: List output in console, HTML report generated, and Allure Report metadata generated
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { detail: true, outputFolder: 'allure-results' }]
  ],

  // Shared settings for all test projects
  use: {
    // Collect trace on the first retry of a failed test
    trace: 'on-first-retry',

    // Take a screenshot only on failure
    screenshot: 'only-on-failure',

    // Keep video recordings only for failed tests
    video: 'retain-on-failure',

    // Run browser in headless mode by default
    headless: false,
  },

  // Configure projects for major browsers to verify cross-browser compatibility
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
