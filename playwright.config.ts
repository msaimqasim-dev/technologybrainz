import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 45000,
  use: {
    baseURL: 'http://127.0.0.1:4192',
    browserName: 'chromium',
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4192 --strictPort',
    url: 'http://127.0.0.1:4192',
    reuseExistingServer: !process.env.CI,
  },
})