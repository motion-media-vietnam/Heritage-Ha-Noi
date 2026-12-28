// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [{
    name: 'national-preview',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        const routes = [
          ['/national-preview', './src/national/Preview.astro'],
          ['/heritage-listing', './src/national/Listing.astro'],
          ['/national-preview/am-thuc', './src/national/Cuisine.astro'],
          ['/national-preview/luu-tru', './src/national/Stays.astro'],
        ];
        for (const [pattern, entrypoint] of routes) {
          injectRoute({ pattern, entrypoint, prerender: true });
          injectRoute({ pattern: pattern + '/en', entrypoint, prerender: true });
        }
      },
    },
  }],
});
