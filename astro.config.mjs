import { defineConfig } from 'astro/config';

// Build the MedhArchitecture landing page as static HTML.
export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  compressHTML: false,
  devToolbar: { enabled: false },
});
