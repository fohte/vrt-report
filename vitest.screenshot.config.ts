import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createStorybookProject } from '@fohte/storybook-addon/vitest-plugin'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

<<<<<<< before updating
import { SCREENSHOT_VIEWPORT } from './.storybook/screenshot-viewport.ts'
import { reportSourceAliases } from './vitest.config.ts'
||||||| last update
import { SCREENSHOT_VIEWPORT } from './.storybook/screenshot-viewport'
=======
import {
  DESKTOP_VIEWPORT,
  MOBILE_VIEWPORT,
} from './.storybook/screenshot-viewport'
>>>>>>> after updating

const dirname = path.dirname(fileURLToPath(import.meta.url))

<<<<<<< before updating
const storybookProject = createStorybookProject({
  name: 'storybook-screenshot-vrt-report',
  rootDir: dirname,
  viewport: SCREENSHOT_VIEWPORT,
  screenshotsSubdir: 'desktop',
  setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
})

||||||| last update
export default defineConfig(
  createStorybookProject({
    name: 'storybook-screenshot-vrt-report',
    rootDir: dirname,
    viewport: SCREENSHOT_VIEWPORT,
    screenshotsSubdir: 'desktop',
    setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
  }),
)
=======
>>>>>>> after updating
export default defineConfig({
<<<<<<< before updating
  ...storybookProject,
  resolve: {
    alias: reportSourceAliases,
||||||| last update
export default defineConfig(
  createStorybookProject({
    name: 'storybook-screenshot-vrt-report',
    rootDir: dirname,
    viewport: SCREENSHOT_VIEWPORT,
    screenshotsSubdir: 'desktop',
    setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
  }),
)
=======
  test: {
    projects: [
      createStorybookProject({
        name: 'storybook-screenshot-vrt-report',
        rootDir: dirname,
        viewport: DESKTOP_VIEWPORT,
        screenshotsSubdir: 'desktop',
        setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
        excludeTags: ['mobile-only'],
      }),
      createStorybookProject({
        name: 'storybook-screenshot-vrt-report-mobile',
        rootDir: dirname,
        viewport: MOBILE_VIEWPORT,
        screenshotsSubdir: 'mobile',
        setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
        excludeTags: ['desktop-only'],
      }),
    ],
>>>>>>> after updating
  },
<<<<<<< before updating
  // The Storybook Vitest project does not use the builder's Vite config.
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- createStorybookProject exposes this plugin list as any[].
  plugins: [tailwindcss(), ...storybookProject.plugins],
  optimizeDeps: {
    // UI source imports JSX and renderer entry points that need CJS interop.
    include: ['react/jsx-runtime', 'react-dom'],
  },
||||||| last update
export default defineConfig(
  createStorybookProject({
    name: 'storybook-screenshot-vrt-report',
    rootDir: dirname,
    viewport: SCREENSHOT_VIEWPORT,
    screenshotsSubdir: 'desktop',
    setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
  }),
)
=======
>>>>>>> after updating
})
