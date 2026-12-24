import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createStorybookProject } from '@fohte/storybook-addon/vitest-plugin'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

import {
  DESKTOP_VIEWPORT,
  MOBILE_VIEWPORT,
} from './.storybook/screenshot-viewport.ts'
import { reportSourceAliases } from './vitest.config.ts'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  resolve: {
    alias: reportSourceAliases,
  },
  // The Storybook Vitest project does not use the builder's Vite config.
  plugins: [tailwindcss()],
  optimizeDeps: {
    // UI source imports JSX and renderer entry points that need CJS interop.
    include: ['react/jsx-runtime', 'react-dom'],
  },
  test: {
    projects: [
      {
        extends: true,
        ...createStorybookProject({
          name: 'storybook-screenshot-vrt-report',
          rootDir: dirname,
          viewport: DESKTOP_VIEWPORT,
          screenshotsSubdir: 'desktop',
          setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
          excludeTags: ['mobile-only'],
        }),
      },
      {
        extends: true,
        ...createStorybookProject({
          name: 'storybook-screenshot-vrt-report-mobile',
          rootDir: dirname,
          viewport: MOBILE_VIEWPORT,
          screenshotsSubdir: 'mobile',
          setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
          excludeTags: ['desktop-only'],
        }),
      },
    ],
  },
})
