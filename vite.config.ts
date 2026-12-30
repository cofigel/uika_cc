import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const ALLOWED_IMAGE_HOSTS = new Set([
  'amnibus.com',
  'anime.bang-dream.com',
  'assets.bdon.moe',
  'bang-dream.com',
  'bushiroad-creative.com',
  'bushiroad-store.com',
  'cdn.shopify.com',
  'i0.hdslb.com',
  'img.event.amnibus.com',
  'prcdn.freetls.fastly.net',
  'prize.bushiroad-creative.com',
  'schecter.co.jp',
  'www.goodsmile.com',
  'www.ikebe-gakki.com',
  'www.lawson.co.jp',
  'www.sweets-paradise.jp',
]);

function sameOriginImageProxyPlugin(): Plugin {
  const attachProxy = (middlewares: { use: (path: string, fn: (req: any, res: any) => void) => void }) => {
    middlewares.use('/__img_proxy', async (req, res) => {
      try {
        const parsed = new URL(req.url || '', 'http://localhost');
        const targetRaw = parsed.searchParams.get('url') || '';
        const target = new URL(targetRaw);
        if (!['https:', 'http:'].includes(target.protocol) || !ALLOWED_IMAGE_HOSTS.has(target.hostname)) {
          res.statusCode = 403;
          res.end('Forbidden host');
          return;
        }
        const upstream = await fetch(target.toString(), {
          headers: { 'User-Agent': 'uika-archive-sharecard/1.0' },
        });
        if (!upstream.ok) {
          res.statusCode = upstream.status;
          res.end('Upstream error');
          return;
        }
        const ct = upstream.headers.get('content-type') || 'image/jpeg';
        const buf = Buffer.from(await upstream.arrayBuffer());
        res.statusCode = 200;
        res.setHeader('Content-Type', ct);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.end(buf);
      } catch {
        res.statusCode = 502;
        res.end('Proxy error');
      }
    });
  };

  return {
    name: 'uika-same-origin-image-proxy',
    configureServer(server) {
      attachProxy(server.middlewares);
    },
    configurePreviewServer(server) {
      attachProxy(server.middlewares);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react({
      babel: {
        browserslistConfigFile: false,
      },
    }),
    tailwindcss(),
    sameOriginImageProxyPlugin(),
  ],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
