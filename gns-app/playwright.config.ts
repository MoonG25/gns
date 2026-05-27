import { defineConfig, devices } from '@playwright/test';

const shouldLaunchWebServer =
  process.env.CI === 'true' || process.env.PLAYWRIGHT_USE_WEBSERVER === 'true';

export default defineConfig({
  testDir: './apps/web/tests/e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: 'html',
  use: {
    baseURL: 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'mobile',
      use: {
        ...devices['iPhone 14'],
      },
    },
    {
      name: 'tablet',
      use: {
        ...devices['iPad Mini'],
      },
    },
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: {
          width: 1280,
          height: 960,
        },
      },
    },
  ],
  webServer: shouldLaunchWebServer
    ? {
        command: 'pnpm --filter @gns/web dev',
        reuseExistingServer: process.env.CI !== 'true',
        timeout: 120_000,
        url: 'http://127.0.0.1:3000',
      }
    : undefined,
});
