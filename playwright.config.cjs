const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests/browser',
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'retain-on-failure' },
  webServer: [
    { command: 'npx cross-env PORT=4371 HOST=127.0.0.1 NODE_ENV=production DB_PATH=data/browser-test.db node server.js', url: 'http://127.0.0.1:4371/api/health', reuseExistingServer: false },
    { command: 'npx cross-env VITE_BASE_PATH=/smart-periodic-table-fullstack/ vite preview --outDir dist-pages --host 127.0.0.1 --port 4372 --strictPort', url: 'http://127.0.0.1:4372/smart-periodic-table-fullstack/', reuseExistingServer: false }
  ],
  projects: [
    { name:'fullstack', use:{...devices['Desktop Chrome'],baseURL:'http://127.0.0.1:4371/'} },
    { name:'pages', use:{...devices['Desktop Chrome'],baseURL:'http://127.0.0.1:4372/smart-periodic-table-fullstack/'} },
    { name:'mobile-pages', use:{...devices['Pixel 7'],baseURL:'http://127.0.0.1:4372/smart-periodic-table-fullstack/'} }
  ]
});
