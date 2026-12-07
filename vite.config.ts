import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Search Console verification without touching source: set VITE_GSC_TOKEN to the
 * token Google gives you (the content= value) and the meta tag is injected at
 * build time. Same idea for the site URL used by the static shell.
 */
function seoTags(env: Record<string, string>): Plugin {
  return {
    name: 'seo-tags',
    transformIndexHtml(html) {
      const gsc = env.VITE_GSC_TOKEN
      const site = (env.VITE_SITE_URL || '').replace(/\/$/, '')
      let out = html
      if (site) out = out.replaceAll('https://doctrim.pages.dev', site)
      if (gsc) {
        out = out.replace('</head>', `  <meta name="google-site-verification" content="${gsc}" />\n  </head>`)
      }
      return out
    },
  }
}

export default defineConfig(({ mode }) => {
  // process.env wins: Cloudflare Pages injects build env vars there, and
  // loadEnv() only reads .env files — that is why the shell kept the default URL.
  const fileEnv = loadEnv(mode, '.', '')
  const procEnv = ((globalThis as any).process?.env ?? {}) as Record<string, string>
  const site = (procEnv.VITE_SITE_URL || procEnv.SITE_URL || fileEnv.VITE_SITE_URL || 'https://doctrim.com').replace(/\/+$/, '')
  const gsc = procEnv.VITE_GSC_TOKEN || fileEnv.VITE_GSC_TOKEN || ''
  const env = { ...fileEnv, VITE_SITE_URL: site, VITE_GSC_TOKEN: gsc }
  return {
  plugins: [react(), seoTags(env)],
  define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(site) },
  // Dev only: the deploy proxy lives in functions/api/[[path]].js, so local
  // development needs its own route to the API or /api/* 404s on 5173.
  server: {
    proxy: { '/api': { target: 'http://127.0.0.1:8090', changeOrigin: true } },
  },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          pdfjs: ['pdfjs-dist'],
          pdflib: ['pdf-lib'],
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  }
})
