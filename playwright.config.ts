import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4300/MakroCalculatorPWA/';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 20_000,
  use: {
    actionTimeout: 5_000,
    baseURL,
    locale: 'de-DE',
    screenshot: 'on',
    video: process.env['CI'] ? 'on' : 'retain-on-failure',
  },
  projects: [
    { name: 'mobil', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command:
      'ng build --base-href /MakroCalculatorPWA/ --output-path dist/e2e && node e2e/serve.mjs dist/e2e/browser /MakroCalculatorPWA/ 4300',
    url: baseURL,
    reuseExistingServer: false,
  },
});
