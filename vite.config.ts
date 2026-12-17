import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fetchLatestPosts } from './netlify/functions/latest.js';

function latestPostsApi(): Plugin {
  return {
    name: 'latest-posts-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0];
        if (path !== '/api/latest') {
          next();
          return;
        }

        try {
          const { posts, cacheable } = await fetchLatestPosts();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader(
            'Cache-Control',
            cacheable ? 'public, max-age=300' : 'no-store',
          );
          res.end(JSON.stringify(posts));
        } catch {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({ youtube: [] }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), latestPostsApi()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
