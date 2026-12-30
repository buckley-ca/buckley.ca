/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  webServer: {
    // Build first so the tests always run against fresh output.
    command: "pnpm run build && pnpm run preview",
    port: 4321,
  },
};

export default config;
