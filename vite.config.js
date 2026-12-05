import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const META_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "style-src-elem 'self' https://fonts.googleapis.com",
  "style-src-attr 'unsafe-inline'",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const ENFORCED_HEADER_CSP = `${META_CSP}; frame-ancestors 'none'`;

const PREVIEW_SECURITY_HEADERS = {
  'Content-Security-Policy': ENFORCED_HEADER_CSP,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

/**
 * Injects the strict <meta http-equiv="Content-Security-Policy"> baseline ONLY
 * into production builds (dist/index.html) so Vite's dev HMR client
 * (`client:1070` inline style injection) is not blocked during local dev.
 */
function injectProductionCspMeta() {
  return {
    name: 'inject-production-csp-meta',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta name="referrer"',
        `<meta http-equiv="Content-Security-Policy" content="${META_CSP}" />\n    <meta name="referrer"`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), injectProductionCspMeta()],
  preview: {
    headers: PREVIEW_SECURITY_HEADERS,
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['gsap', 'lenis'],
        },
      },
    },
  },
});
