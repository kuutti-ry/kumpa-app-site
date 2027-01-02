import { defineConfig } from "astro/config";
import { chosen } from "./src/lib/palettes.ts";
import { redirects } from "./src/lib/redirects.ts";

// The public API is read server-to-server. Amplify uses the same exact-path
// reverse proxy in production. The local server never forwards browser cookies.
const healthProxy = {
  "^/status/health\\.json$": {
    target: "https://api.kumpa.fi",
    changeOrigin: true,
    rewrite: () => "/health",
    headers: { cookie: "", authorization: "" },
    proxyTimeout: 5000,
  },
};

export default defineConfig({
  vite: { server: { proxy: healthProxy }, preview: { proxy: healthProxy } },
  site: "https://kumpa.fi",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  // An old address leads to the site, never to a copy in other colours.
  redirects: chosen() ? {} : redirects,
  devToolbar: { enabled: false },
});
