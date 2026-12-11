import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel exposes git metadata as env vars at build time. Bake them into the
// bundle so the page shows exactly which (signed) commit was deployed.
const env = process.env
const build = {
  sha: env.VERCEL_GIT_COMMIT_SHA || 'local',
  message: env.VERCEL_GIT_COMMIT_MESSAGE || 'local dev build',
  author: env.VERCEL_GIT_COMMIT_AUTHOR_NAME || 'you',
  branch: env.VERCEL_GIT_COMMIT_REF || 'main',
  env: env.VERCEL_ENV || 'development',
  builtAt: new Date().toISOString(),
}

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD__: JSON.stringify(build),
  },
})
