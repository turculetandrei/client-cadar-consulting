import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  use: { baseURL: "http://localhost:3000" },
  webServer: {
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    timeout: 180000,
    // Deliberately false. With `true`, any server already listening on 3000 —
    // including a stale one from an earlier build — is reused and the
    // `npm run build` above never runs, so the suite silently tests old code.
    // That happened here: six passing tests reported as failures against a
    // build from twenty minutes earlier. Slower, but the results mean
    // something.
    reuseExistingServer: false,
  },
});
