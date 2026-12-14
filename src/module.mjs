// Nuxt-модуль набора компонентов Tl* (@totaling/ui).
//
//   // nuxt.config.ts
//   modules: ['@totaling/ui'],
//   totalingUi: { toastAlias: true },   // необязательно
//
// Что делает:
//   • регистрирует компоненты Tl* (src/runtime/components, имя = Tl + имя файла);
//   • авто-импорт useTlToast, useTlPagedSort, форматтеров tlMoney/tlNumber/tlDate/tlInitials,
//     помощников вариантов tlPaint/tlControl/tlBox и типов TlOption, TlColor и т. п.;
//   • подключает CSS токенов, вариантов и всплывающих элементов (раньше CSS приложения —
//     приложение может переопределить любой --tl-*);
//   • шрифты Golos Text и IBM Plex Mono (Google Fonts), иконки MDI, базовый сброс стилей
//     (иконки и сброс — только если в приложении нет Vuetify, он даёт их сам);
//   • reka-ui в optimizeDeps, dedupe vue/reka-ui (важно при подключении через file:).
//
// Модуль написан на чистом JS (.mjs), чтобы пакет ставился из git без шага сборки.
import { fileURLToPath } from 'node:url'
import { dirname, join, sep } from 'node:path'
import { realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { addComponentsDir, addImports, defineNuxtModule, hasNuxtModule } from '@nuxt/kit'

const here = dirname(fileURLToPath(import.meta.url))
const runtime = join(here, 'runtime')
const pkgRoot = join(here, '..')

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap'

const UTILS = {
  tlVariant: [
    'tlPaint', 'tlControl', 'tlBox', 'tlColorByName',
    'TL_COLORS', 'TL_PAINTS', 'TL_SIZES', 'TL_SHAPES', 'TL_SURFACES', 'TL_RADII', 'TL_DENSITIES',
  ],
  tlFormat: ['tlMoney', 'tlNumber', 'tlDate', 'tlInitials'],
}
const TYPES = {
  tlVariant: ['TlColor', 'TlPaint', 'TlSize', 'TlShape', 'TlSurface', 'TlRadius', 'TlDensity', 'TlElevation', 'TlFieldLook'],
  tlTypes: ['TlValue', 'TlOption', 'TlColumn', 'TlMenuItem', 'TlReceiptRow', 'TlTimelineItem', 'TlFileItem'],
}

export default defineNuxtModule({
  meta: {
    name: '@totaling/ui',
    configKey: 'totalingUi',
    compatibility: { nuxt: '>=4.0.0' },
  },
  defaults: {
    /** Подключить шрифты Golos Text и IBM Plex Mono с Google Fonts. */
    fonts: true,
    /**
     * CSS иконок MDI (@mdi/font). 'auto' — подключить, только если в приложении нет
     * vuetify-nuxt-module (он подключает MDI сам).
     */
    icons: 'auto',
    /**
     * Авто-импорт useToast() → useTlToast(). Включать, когда в приложении нет своего
     * useToast (например, vue-toastification в lab). По умолчанию выключено.
     */
    toastAlias: false,
    /**
     * Базовый сброс стилей (tl-reset.css). 'auto' — только если в приложении нет
     * vuetify-nuxt-module: компоненты рассчитаны на ту же основу, что даёт сброс Vuetify.
     */
    reset: 'auto',
  },
  setup(options, nuxt) {
    // ---------- компоненты ----------
    addComponentsDir({ path: join(runtime, 'components'), prefix: 'Tl', pathPrefix: false })

    // ---------- авто-импорт ----------
    addImports([
      { name: 'useTlToast', from: join(runtime, 'composables/useTlToast') },
      { name: 'tlToastManager', from: join(runtime, 'composables/useTlToast') },
      { name: 'useTlPagedSort', from: join(runtime, 'composables/useTlPagedSort') },
      { name: 'useTlAttrs', from: join(runtime, 'composables/useTlAttrs') },
      ...Object.entries(UTILS).flatMap(([file, names]) =>
        names.map((name) => ({ name, from: join(runtime, 'utils', file) })),
      ),
      ...Object.entries(TYPES).flatMap(([file, names]) =>
        names.map((name) => ({ name, from: join(runtime, 'utils', file), type: true })),
      ),
      { name: 'TlToastKind', from: join(runtime, 'composables/useTlToast'), type: true },
      { name: 'TlSortState', from: join(runtime, 'composables/useTlPagedSort'), type: true },
    ])
    if (options.toastAlias) {
      addImports({ name: 'useTlToast', as: 'useToast', from: join(runtime, 'composables/useTlToast') })
    }

    // ---------- CSS: раньше CSS приложения, чтобы его можно было переопределить ----------
    const css = ['tl-tokens.css', 'tl-variants.css', 'tl-overlay.css'].map((f) => join(runtime, 'css', f))
    const hasVuetify = hasNuxtModule('vuetify-nuxt-module', nuxt)
    const useIcons = options.icons === 'auto' ? !hasVuetify : !!options.icons
    const useReset = options.reset === 'auto' ? !hasVuetify : !!options.reset
    if (useIcons) css.unshift('@mdi/font/css/materialdesignicons.css')
    if (useReset) css.unshift(join(runtime, 'css', 'tl-reset.css'))
    nuxt.options.css.unshift(...css)

    // ---------- шрифты ----------
    if (options.fonts) {
      const head = nuxt.options.app.head
      head.link = head.link ?? []
      if (!head.link.some((l) => typeof l.href === 'string' && l.href.includes('family=Golos+Text'))) {
        head.link.push(
          { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
          { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
          { rel: 'stylesheet', href: FONTS_HREF },
        )
      }
    }

    // ---------- подключение через file:../totaling-ui ----------
    // Пакет лежит вне приложения со своими node_modules (там vue и reka-ui для витрины).
    // Чтобы проверка типов не видела две копии vue (теряются глобалы шаблонов),
    // направляем vue и reka-ui на копии приложения.
    const linked = !realpathSync(pkgRoot).startsWith(realpathSync(nuxt.options.rootDir) + sep)
    if (linked) {
      const req = createRequire(join(nuxt.options.rootDir, 'package.json'))
      const ts = (nuxt.options.typescript.tsConfig ??= {})
      const paths = ((ts.compilerOptions ??= {}).paths ??= {})
      for (const dep of ['vue', 'reka-ui']) {
        try {
          const dir = dirname(req.resolve(`${dep}/package.json`))
          paths[dep] = [dir]
          paths[`${dep}/*`] = [`${dir}/*`]
        } catch {
          // зависимости нет в приложении — оставляем как есть
        }
      }
    }

    // ---------- сборка ----------
    // Исходники .vue/.ts идут без сборки — пусть Nuxt и Vite их транспилируют.
    nuxt.options.build.transpile.push(runtime)
    nuxt.hook('vite:extendConfig', (config) => {
      config.optimizeDeps = config.optimizeDeps ?? {}
      config.optimizeDeps.include = [...(config.optimizeDeps.include ?? []), 'reka-ui']
      config.optimizeDeps.exclude = [...(config.optimizeDeps.exclude ?? []), '@totaling/ui']
      config.resolve = config.resolve ?? {}
      config.resolve.dedupe = [...(config.resolve.dedupe ?? []), 'vue', 'reka-ui', '@vueuse/core']
      // при подключении через file: пакет лежит вне папки приложения
      config.server = config.server ?? {}
      config.server.fs = config.server.fs ?? {}
      config.server.fs.allow = [...(config.server.fs.allow ?? []), pkgRoot]
    })
  },
})
