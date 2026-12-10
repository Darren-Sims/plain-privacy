// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://plainprivacy.co.uk',
  output: 'static',
  trailingSlash: 'always',
  build: {
    // Keep every stylesheet in its own file, so the Content Security Policy
    // can stay at style-src 'self' with no inline styles.
    inlineStylesheets: 'never',
  },
  // No dev toolbar: it is only for local work, but keep the dev page close to production.
  devToolbar: { enabled: false },
});
