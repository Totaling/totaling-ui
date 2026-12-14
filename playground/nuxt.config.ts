// Витрина набора Tl* — отдельное приложение без входа и API.
// Модуль подключён из исходников (../src/module.mjs), правки видны сразу.
import { fileURLToPath } from 'node:url'

const src = (p: string) => fileURLToPath(new URL(`../src/${p}`, import.meta.url))

export default defineNuxtConfig({
  compatibilityDate: '2026-07-15',
  devtools: { enabled: false },
  ssr: false,
  modules: [src('module.mjs')],
  // как у пакета, установленного в приложение: @totaling/ui/types, @totaling/ui/runtime
  alias: {
    '@totaling/ui/types': src('runtime/utils/tlTypes.ts'),
    '@totaling/ui/runtime': src('runtime/index.ts'),
  },
  totalingUi: { toastAlias: true },
  app: {
    head: {
      title: 'Totaling UI — набор компонентов',
      htmlAttrs: { lang: 'ru' },
      meta: [{ name: 'robots', content: 'noindex, nofollow' }],
    },
  },
  devServer: { port: Number(process.env.PORT) || 3100 },
})
