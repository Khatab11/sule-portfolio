// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://suleabdellah.com',
  // Default pages remain static; /admin, /api/*, /keystatic/* opt into SSR
  // individually with `export const prerender = false`.
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  integrations: [
    react(),
    keystatic(),
    sitemap({
      // Keep the private management pages and the search page out of the sitemap
      filter: (page) => !/\/(admin|keystatic|search)(\/|$)/.test(new URL(page).pathname),
    }),
    mdx(),
    markdoc(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
