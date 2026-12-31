import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import os from 'os';
import {defineConfig, loadEnv} from 'vite';
import obfuscator from 'vite-plugin-javascript-obfuscator';

const PRIVATE_IPV4 = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;

function findLanAddress() {
  const candidates = [];
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries || []) {
      if (entry.family !== 'IPv4') continue;
      if (entry.internal) continue;
      if (entry.address.startsWith('169.254.')) continue;
      candidates.push({
        address: entry.address,
        preferred: PRIVATE_IPV4.test(entry.address),
      });
    }
  }
  candidates.sort((a, b) => Number(b.preferred) - Number(a.preferred));
  return candidates.length > 0 ? candidates[0].address : null;
}

function sendLanOrigin(res, httpServer) {
  const address = httpServer ? httpServer.address() : null;
  const port = address && typeof address === 'object' ? address.port : null;
  const host = findLanAddress();

  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');

  if (!host || !port) {
    res.statusCode = 503;
    res.end(JSON.stringify({ error: 'No LAN address is available on this machine.' }));
    return;
  }

  res.statusCode = 200;
  res.end(JSON.stringify({ origin: 'http://' + host + ':' + port }));
}

function lanOriginPlugin() {
  const mount = (server) => {
    server.middlewares.use('/__uihub/lan-origin', (req, res) =>
      sendLanOrigin(res, server.httpServer || null),
    );
  };

  return {
    name: 'uihub-lan-origin',
    configureServer: mount,
    configurePreviewServer: mount,
  };
}


export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    css: {
      devSourcemap: false, // Hide CSS sourcemaps in dev
    },
    plugins: [
      react(), 
      tailwindcss(),
      lanOriginPlugin(),
      /* mode === 'production' && obfuscator({
        options: {
          compact: true,
          controlFlowFlattening: true,
          controlFlowFlatteningThreshold: 1,
          numbersToExpressions: true,
          simplify: true,
          stringArrayThreshold: 1,
          splitStrings: true,
          splitStringsChunkLength: 5,
          unicodeEscapeSequence: true,
          identifierNamesGenerator: 'hexadecimal',
          selfDefending: false, // Disable to prevent breaking dev logic
          debugProtection: false, // Disable to prevent breaking dev logic
          debugProtectionInterval: 0,
          disableConsoleOutput: false,
        }
      }) */
    ].filter(Boolean),

    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@/app/stores': path.resolve(__dirname, 'src/components/ui/CloudScroll/stores'),
        '@stores': path.resolve(__dirname, 'src/components/ui/CloudScroll/stores'),
        '@constants': path.resolve(__dirname, 'src/components/ui/CloudScroll/constants'),
        '@types': path.resolve(__dirname, 'src/components/ui/CloudScroll/types'),
        '@/components/ui': path.resolve(__dirname, 'src/components/ui'),
        '@/components': path.resolve(__dirname, 'src/components'),
        'next-themes': path.resolve(__dirname, 'lib/next-themes.ts'),
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: true, // Bind to 0.0.0.0 so phones/laptops on the same network can access
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify-file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    preview: {
      host: true,
    },
    build: {
      sourcemap: false, // Prevents hackers from seeing original source code in production
      minify: 'esbuild',
      reportCompressedSize: false,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          // Without this, Rollup hoists the *dependencies* of every package
          // listed in manualChunks into those same vendor chunks. That is how a
          // pure data module ended up with static imports of three.js and
          // recharts: the built templatesData chunk carried side-effect imports
          // of vendor-three (518 kB) and vendor-charts (386 kB), so even a flat
          // 2D template downloaded both before it could render. With this flag
          // only the named packages are grouped, and a page that never imports
          // them no longer pulls them in.
          onlyExplicitManualChunks: true,
          manualChunks: {
            // Split heavy vendor libraries into separate chunks for better caching and faster initial load
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-three': ['three'],
            'vendor-spline': ['@splinetool/react-spline', '@splinetool/runtime'],
            'vendor-motion': ['framer-motion', 'motion'],
            'vendor-gsap': ['gsap', 'lenis'],
            'vendor-icons': ['lucide-react'],
            'vendor-utils': ['firebase/app', 'firebase/auth', 'firebase/firestore', 'firebase/storage', 'firebase/analytics'],
            'vendor-charts': ['recharts'],
          }
        }
      }
    },
  };
});
