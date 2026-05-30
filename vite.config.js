import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base path ensures the portfolio assets compile and load perfectly when deployed on GitHub Pages or nested paths.
  base: './',
  build: {
    outDir: 'dist',
    minify: 'esbuild', // Rapid, high-performance compilation minification
    sourcemap: false,
    assetsInlineLimit: 4096, // Inline small assets under 4KB for fewer network queries
  }
});
