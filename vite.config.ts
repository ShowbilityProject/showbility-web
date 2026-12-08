import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

import netlify from '@netlify/vite-plugin-tanstack-start'

// Netlify PR 미리보기에서는 알파 앱을, 그 외에는 운영 앱을 엽니다.
const appScheme =
  process.env.CONTEXT === 'deploy-preview' ? 'showbility-alpha' : 'showbility'

const config = defineConfig({
  define: {
    'import.meta.env.VITE_APP_SCHEME': JSON.stringify(appScheme),
  },
  plugins: [
    devtools(),
    netlify(),
    // this is the plugin that enables path aliases
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tanstackStart(),
    vanillaExtractPlugin(),
    viteReact({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],
})

export default config



