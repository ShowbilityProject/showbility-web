import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

import netlify from '@netlify/vite-plugin-tanstack-start'

// dev 브랜치(dev--showbility.netlify.app)와 PR 미리보기는 알파 앱과 개발 서버를,
// 그 외에는 운영 환경을 사용합니다.
const isAlpha = ['branch-deploy', 'deploy-preview'].includes(
  process.env.CONTEXT ?? '',
)
const env = {
  VITE_APP_SCHEME: isAlpha ? 'showbility-alpha' : 'showbility',
  VITE_API_URL: isAlpha
    ? 'https://showbility-server-02ugv.kinsta.app'
    : 'https://api.showbility.art',
  VITE_SITE_URL:
    (isAlpha && process.env.DEPLOY_PRIME_URL) || 'https://showbility.art',
}

const config = defineConfig({
  define: Object.fromEntries(
    Object.entries(env).map(([key, value]) => [
      `import.meta.env.${key}`,
      JSON.stringify(value),
    ]),
  ),
  plugins: [
    devtools(),
    // 엣지 함수를 쓰지 않아서 로컬 흉내 기능을 끕니다. 켜 두면 최신 Deno에서
    // `--allow-scripts` 옵션 오류로 개발 서버가 꺼져요.
    netlify({ dev: { edgeFunctions: { enabled: false } } }),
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



