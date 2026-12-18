const { defineConfig, devices } = require('@playwright/test');


const config = ({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 40 * 1000,
  },
  use: {
    browserName: 'chromium',
    headless : false,

  },


});

module.exports = config;