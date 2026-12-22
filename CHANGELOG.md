# Изменения

## 0.1.1 — 22.12.2026

- Исправлено: `TlTable` падал в приложении (`computed is not defined`) — не было явного импорта.
- Исправлено: `TlButton` и `TlQuickAction` с `to` падали (`resolveComponent` без импорта) — теперь
  `NuxtLink` из `#components`, как в `TlPageHeader` и `TlPanel`.
- `npm run check:imports` — ищет пропущенные явные импорты в `src/runtime` (витрина их не ловит).
- Витрина: наброски экранов «Склад → Остатки» и «Журналы» (`/demo/stock`, `/demo/journals`), перенесены из
  `totaling-manager-next-new` (`/ui-kit-stock`, `/ui-kit-journals`); каркас `layouts/demo.vue`.

## 0.1.0 — 14.12.2026

Первый выпуск: набор Tl* вынесен из `totaling-manager-next-new` в отдельный пакет.

- Nuxt-модуль `@totaling/ui`: компоненты, авто-импорт, CSS, шрифты; опции `fonts`, `icons`, `reset`, `toastAlias`.
- 50 компонентов Tl* (фундамент, оверлеи на Reka UI 2.11), новый `TlProvider` для `app.vue`.
- `useToast` → `useTlToast` (в приложении — `useToast` через `toastAlias`).
- `tl-reset.css` — базовый сброс для приложений без Vuetify (повторяет сброс Vuetify).
- Витрина — `playground/`, прототип-эталон — `docs/prototype`.
