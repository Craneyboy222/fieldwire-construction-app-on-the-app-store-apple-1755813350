import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  use: {
    headless: true,
    baseURL: 'http://localhost:3000',
    viewport: { width: 1280, height: 720 },
  },
  testDir: './__tests__/e2e',
  retries: 1,
  reporter: [['list'], ['json', { outputFile: 'results.json' }]],
};

export default config;