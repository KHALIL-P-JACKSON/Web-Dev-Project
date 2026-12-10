import { defineConfig, devices } from '@playwright/test';

const previewPort = 4174;
const baseURL = `http://127.0.0.1:${previewPort}/Web-Dev-Project/`;
const serveBuild = `npm run preview -- --host 127.0.0.1 --port ${previewPort} --strictPort`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    colorScheme: 'light',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command:
      process.env.PLAYWRIGHT_USE_BUILD_ARTIFACT === '1'
        ? serveBuild
        : `npm run build && ${serveBuild}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
