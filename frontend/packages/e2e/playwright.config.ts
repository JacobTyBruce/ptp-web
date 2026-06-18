import { defineConfig, devices } from '@playwright/test'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const frontendDir = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../..')

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'www',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3000' },
      testMatch: 'www/**/*.spec.ts',
    },
    {
      name: 'actives',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3001' },
      testMatch: 'actives/**/*.spec.ts',
    },
    {
      name: 'alumni',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3002' },
      testMatch: 'alumni/**/*.spec.ts',
    },
  ],
  webServer: [
    {
      command: 'npm run dev:www',
      url: 'http://localhost:3000',
      reuseExistingServer: !process.env.CI,
      cwd: frontendDir,
    },
    {
      command: 'npm run dev:actives',
      url: 'http://localhost:3001',
      reuseExistingServer: !process.env.CI,
      cwd: frontendDir,
    },
    {
      command: 'npm run dev:alumni',
      url: 'http://localhost:3002',
      reuseExistingServer: !process.env.CI,
      cwd: frontendDir,
    },
  ],
})
