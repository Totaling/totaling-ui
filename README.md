# @totaling/ui

Набор компонентов Tl* для кабинетов Totaling — Nuxt-модуль на [Reka UI](https://reka-ui.com), без Vuetify.
Подключается к `totaling-manager-next` и `totaling-lab`, чтобы постепенно заменять в них компоненты Vuetify.

- Правила, состав и примеры компонентов — [`COMPONENTS.md`](./COMPONENTS.md).
- Эталон стиля — прототип в [`docs/prototype`](./docs/prototype) (данные выдуманные).
- Живая витрина — `playground/`; там же наброски будущих экранов на Tl* с выдуманными данными
  (`/demo/stock` — «Склад → Остатки», `/demo/journals` — «Журналы»).

## Витрина

```bash
npm install
npm run dev          # http://localhost:3100, один раздел — /?only=forms
```

Витрина — отдельное Nuxt-приложение без входа и API; модуль подключён из исходников, правки видны сразу
(после правки `src/module.mjs` dev-сервер нужно перезапустить).

## Подключение к приложению

Пакет ставится из git по тегу, без шага сборки — как `@totaling/internal`:

```jsonc
// package.json
"dependencies": {
  "@totaling/ui": "github:Totaling/totaling-ui#v0.1.0"
}
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['vuetify-nuxt-module', '@pinia/nuxt', '@totaling/ui'],
  totalingUi: {
    // toastAlias: true,  // useToast() → тосты набора (только если в приложении нет своего useToast)
  },
})
```

```vue
<!-- app.vue -->
<template>
  <TlProvider>
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </TlProvider>
</template>
```

После этого на любой странице доступны `<TlButton>`, `<TlModal>` и т. д., `useTlToast()`, `tlMoney()`;
типы — `import type { TlOption } from '@totaling/ui/types'`.

Что делает модуль: регистрирует компоненты Tl*, авто-импорт помощников и типов, CSS токенов, вариантов и
всплывающих элементов (раньше CSS приложения — любой `--tl-*` можно переопределить у себя), шрифты Golos Text и
IBM Plex Mono, `reka-ui` в `optimizeDeps`, `dedupe` для `vue`/`reka-ui`.

### Опции (`totalingUi`)

| Опция | По умолчанию | Что делает |
|---|---|---|
| `fonts` | `true` | ссылки на Google Fonts (Golos Text, IBM Plex Mono) |
| `icons` | `'auto'` | CSS `@mdi/font`; `'auto'` — только если нет `vuetify-nuxt-module` (он подключает MDI сам) |
| `reset` | `'auto'` | базовый сброс `tl-reset.css`; `'auto'` — только без Vuetify (у него свой такой же) |
| `toastAlias` | `false` | авто-импорт `useToast()` → `useTlToast()` |

### Рядом с Vuetify

Подключение пакета существующие экраны не меняет: глобально пакет задаёт только переменные `--tl-*` и правило
блокировки прокрутки под открытым окном. Экраны переводятся на Tl* по одному.

- Tl-выпадашки (`TlSelect`, `TlMenu`, …) работают и внутри `v-dialog`. Обратное — нет: `v-select` внутри
  `TlModal` окажется под окном, в `TlModal` — только поля Tl*.
- В lab остаётся `vue-toastification` со своим `useToast()`: `toastAlias` не включать, тосты набора —
  `useTlToast()`. Оба вида тостов работают одновременно.

### Требования

Nuxt 4, Vue 3.5, TypeScript в приложении (компилятору Vue он нужен для типов пропсов из соседних файлов;
npm 7+ ставит его сам как peer-зависимость), `@mdi/font` — если в приложении нет Vuetify.

## Разработка вместе с приложением

Чтобы правки пакета сразу были видны в приложении, подключите его локальной папкой (только у себя, не коммитить):

```bash
cd totaling-manager-next
npm install ../totaling-ui      # в package.json станет "file:../totaling-ui" — перед коммитом вернуть тег
```

Модуль сам разрешает Vite читать папку пакета и убирает дубли `vue`/`reka-ui`.

## Выпуск версии

1. Записать изменения в `CHANGELOG.md`, поднять `version` в `package.json` (semver: исправление — патч,
   новый компонент или проп — минор, несовместимое изменение API — мажор).
2. Коммит, тег `vX.Y.Z`, push с тегами.
3. В приложении поменять тег в `package.json` (`#vX.Y.Z`) и `npm install`.

Проверка перед выпуском: `npm run check:imports`, `npm run typecheck`, витрина, сборка приложения с пакетом из `npm pack`
(так пакет лежит в `node_modules` копией, как после установки из git, а не симлинком).

`check:imports` обязателен: витрина берёт `src/` напрямую, и Nuxt подставляет туда авто-импорты, а в
`node_modules` — нет. Забытый `import { computed } from 'vue'` на витрине работает, а в приложении роняет
страницу с 500 (так было с `TlTable` в 0.1.0).
