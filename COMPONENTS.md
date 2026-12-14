# Набор компонентов Tl*

Интерфейс кабинетов Totaling по дизайн-прототипу `docs/prototype` (эталон стиля, данные выдуманные).
Живая витрина со всеми компонентами во всех вариантах — `npm run dev` в этом репозитории,
http://localhost:3100 (один раздел — `/?only=forms`). Разделы витрины лежат в `playground/components/kit/*`.

Компоненты регистрирует модуль: `src/runtime/components/Button.vue` → `<TlButton>`. Как подключить пакет к
приложению — в `README.md`.

## Принципы

- **Внешний вид только из токенов.** Цвета, радиусы, тени и шрифты берутся из CSS-переменных `--tl-*` в
  `src/runtime/css/tl-tokens.css`. Новых hex-значений в компонентах и в `tl-variants.css` не заводим.
- **Палитра — шкалы** `--tl-{brand|neutral|green|amber|red|blue}-{50…800}`: 50 едва заметный фон, 100 мягкий,
  150 мягкий при наведении, 200 рамка, 300 рамка при наведении, **500 заливка**, 600 заливка при наведении,
  **700 текст и суммы**, 800 текст на мягком фоне. Заливки (500): brand `#7B5DDA`, green `#379544`,
  red `#DD282D`, amber `#FFC669`, neutral `#899CA4`, blue `#3B7BCF`; остальные шаги подобраны в OKLCH вокруг них.
  Текст на заливке (`--c-on`): белый у brand/green/red/blue/neutral, тёмный (`--tl-ink`) у amber.
- **Нейтральная шкала — только для цвета `neutral`** (заливка и мягкий фон кнопок, бейджей). Поверхности и линии
  экрана (`--tl-line`, `--tl-head`, `--tl-soft`, `--tl-active`) — отдельные значения прототипа, от шкалы не
  зависят; рамка neutral outline = `--tl-line`, как у полей. «Неактивные» серые (дорожка переключателя, точки) —
  `--tl-line-strong`.
- **Линии и тени — как в прототипе:** `--tl-line #E5E2EF`, `--tl-line-2 #F0EDF7`, `--tl-line-strong #CFC9E2`;
  тени `--tl-sh` (карточки), `--tl-sh-raise` (бегунок, сегмент), `--tl-sh-pop` (меню, выпадашки),
  `--tl-sh-toast`, `--tl-sh-modal`. Свои тени в компонентах не пишем.
- **Скругления — только шкала прототипа:** `--tl-r-xs 6` · `--tl-r-sm 8` · `--tl-r-md 10` · `--tl-r-lg 12` ·
  `--tl-r 14` · `--tl-r-modal 16` · `--tl-r-pill`. Чисел вне шкалы не пишем (кроме 2–4px у мелких меток).
- **Фокус — мягкое кольцо** `box-shadow: var(--tl-ring)` (на строках — `inset 0 0 0 2px var(--tl-ring-color)`),
  не `outline`.
- **Не трогаем существующие экраны.** Глобальных стилей для `body`, `button` и `table` нет (одно исключение —
  перенос блокировки прокрутки с `body` на `html`, пока открыто окно или список, см. `tl-overlay.css`).
  Базовый сброс `tl-reset.css` подключается, только когда в приложении нет Vuetify (он даёт такой же сам).
  Страница выглядит по-новому, только если собрана из `Tl*`.
- **Без Vuetify.** Внутри Tl* нет ни одного `v-*`: иконки — `<TlIcon>` (глифы `@mdi/font`), спиннер —
  `<TlSpinner>` (SVG), окна, списки, меню, подсказки и тосты — на [Reka UI](https://reka-ui.com) (headless:
  поведение и доступность от Reka, вид — наш). Подробнее — «Всплывающие элементы».
- **Данных и API в компонентах нет.** Компонент получает значения пропсами и сообщает о действиях событиями.
  Запросы делает страница приложения.
- **Импорты внутри пакета — явные.** В `node_modules` авто-импорт Nuxt не работает: в компонентах пакета
  `ref`, `computed` — из `'vue'`, соседние Tl* — `import TlIcon from './Icon.vue'`, помощники — из `../utils/*`.
- **Суммы и номера — моноширинным шрифтом**: `TlAmount`, проп `mono`, класс `tl-num`. Деньги форматирует
  `tlMoney()`.

## Оси вариантов

У всех компонентов одни и те же названия пропсов. Классы и типы описаны в `src/runtime/css/tl-variants.css` и
`src/runtime/utils/tlVariant.ts`.

| Проп | Значения | Что меняет |
|---|---|---|
| `color` | `brand` `neutral` `dark` `green` `amber` `red` `blue` | цвет (у каждого: заливка, мягкий фон, рамка, «едва заметный») |
| `variant` | `solid` `soft` `outline` `ghost` `link` | заливка элемента (у бейджа, фишек и прочих — подмножество) |
| `size` | `xs` 28 · `sm` 32 · `md` 38 · `lg` 44 px | высота, шрифт, отступы, иконка |
| `shape` | `square` `default` `pill` (+ `circle` у кнопки-иконки) | скругление элемента |
| `surface` | `card` `flat` `outline` `soft` `tinted` `solid` `plain` | поверхность блока (панель, плитка, лист) |
| `elevation` | `0`–`3` | тень блока: нет · `sh` · `sh-pop` · `sh-modal` |
| `radius` | `none` `sm` (8) `md` (14, у модалки 16) | скругление блока |
| `density` | `compact` `default` `comfortable` | внутренние отступы панелей, строк, таблиц |

У полей формы свой набор (`TlFieldLook`): `size` (по умолчанию `lg`), `variant` `outline | filled | underline`,
`shape`, `labelPosition` `top | left`, `labelWidth`.

Тот же вид без компонента: `tlPaint(color, variant)`, `tlControl(size, shape)`, `tlBox({ surface, … })`
возвращают нужные классы.

## Состав

| Группа | Компоненты |
|---|---|
| Каркас экрана | `TlPageHeader`, `TlPanel`, `TlSheet` + `TlSection`, `TlActionBar`, `TlDivider` |
| Основа | `TlIcon`, `TlSpinner` |
| Кнопки | `TlButton`, `TlIconButton`, `TlQuickAction` |
| Метки | `TlBadge`, `TlTag`, `TlCounter`, `TlStatus`, `TlDot`, `TlAmount`, `TlAvatar`, `TlAvatarGroup` |
| Показатели | `TlKpi`, `TlStat`, `TlProgress` |
| Списки | `TlTable`, `TlListRow`, `TlKv`, `TlTimeline` |
| Переключатели | `TlTabs`, `TlChips`, `TlSegmented`, `TlChoiceCards` |
| Формы | `TlField`, `TlInput`, `TlTextarea`, `TlSelect`, `TlAutocomplete`, `TlCheckbox`, `TlSwitch`, `TlRadioGroup`, `TlFileDrop` |
| Окна и всплывающее | `TlModal`, `TlConfirm`, `TlPopover`, `TlMenu`, `TlTooltip`, `TlToaster` + `useTlToast()` |
| Приложение | `TlProvider` — один раз в `app.vue`: задержка подсказок и место для тостов |
| Пояснения и загрузка | `TlNotice`, `TlEmpty`, `TlReceipt`, `TlSkeleton` |

Что легко перепутать:

- `TlPanel` по умолчанию **без отступов в теле**: таблицы и строки встают вплотную. Для текста — `padded`.
- `TlSheet` — рамка документа; содержимое кладите в `TlSection`, отступы у разделов.
- `TlDot label` — только для экранного диктора и подсказки, видимый текст пишите рядом. Произвольный цвет — `custom`.
- `TlKv masked` показывает «•••» и шлёт `reveal`. Само значение (ИНН, ставка, IBAN) отдаёт сервер после
  проверки прав и записи в аудит.
- `TlProgress color="auto"`: обычно «чем больше, тем хуже» (`warnAt` 70, `dangerAt` 90),
  с `invert` — «чем больше, тем лучше» (`warnAt` 50, `dangerAt` 25).
- Старые названия заменены: `variant="primary"` → `color="brand" variant="solid"`,
  `variant="danger-solid"` → `color="red" variant="solid"`, `variant="quiet"` → `variant="ghost"`,
  `TlBadge tone` → `color`, `TlAvatar size="lg"` (96 px) → `size="xl"`.

Вспомогательное:

- `utils/tlTypes.ts` — типы `TlOption`, `TlColumn`, `TlMenuItem`, `TlReceiptRow`, `TlTimelineItem` и
  `TlFileItem`. В приложении: `import type { TlOption } from '@totaling/ui/types'` (или авто-импорт типа).
- `utils/tlFormat.ts` — `tlMoney`, `tlNumber`, `tlDate`, `tlInitials` (в приложении — авто-импорт).
- `composables/useTlAttrs.ts` — у полей формы `class` и `style` уходят на обёртку, остальные атрибуты — на `<input>`.
- `composables/useTlToast.ts` — `useTlToast()`: `success` / `error` / `warning` / `info`, работает и вне
  компонентов. С опцией модуля `toastAlias: true` в приложении доступен и как `useToast()`.
- `composables/useTlPagedSort.ts` — сортировка по заголовку и постраничная нарезка для `TlTable`.

Утилиты раскладки из `tl-tokens.css`:

- `tl-grid tl-grid-2…5` — сетка блоков;
- `tl-form-grid` — сетка полей формы;
- `tl-span-all` — поле на всю ширину;
- `tl-row` — ряд кнопок;
- `tl-stack` — блоки столбиком;
- `tl-root` — шрифт и цвет текста набора.

## Иконки `TlIcon`

```vue
<TlIcon icon="mdi-calendar-blank-outline" />          <!-- 1.5em от шрифта родителя -->
<TlIcon icon="mdi-plus" :size="16" />                  <!-- точный размер -->
<TlIcon icon="mdi-alert-outline" label="Просрочено" /> <!-- смысловая: role="img" -->
```

- Глиф MDI занимает ~5/6 своего бокса, поэтому по умолчанию 1.5em (как было у `v-icon`).
- Размер снаружи: класс на самой иконке (`.tl-btn__ic { font-size: … }` — у иконки нулевая специфичность)
  или переменная `--tl-icon-size` у родителя. У `TlIconButton` — `1.2em`, чтобы глиф не распирал кнопку.
- Где у MDI есть `-outline`-вариант, берите его: он легче заливного.
- CSS шрифта иконок подключает модуль, если в приложении нет `vuetify-nuxt-module` (тот подключает MDI сам).
  Опция модуля `icons: 'auto' | true | false`.

## Всплывающие элементы

Окна (`TlModal`, `TlConfirm`), списки (`TlSelect`, `TlAutocomplete`), `TlPopover`, `TlMenu`, `TlTooltip` и тосты
сделаны на Reka UI (`reka-ui`, импорт явный — внутри компонента). Reka даёт поведение: фокус внутри окна и
возврат на кнопку, Esc, клик мимо, стрелки и поиск по первым буквам, блокировку прокрутки, переворот у края
экрана, ARIA. Вид — наш, в `src/runtime/css/tl-overlay.css`:

- `.tl-pop` — поверхность выпадашки (как `.hr-menu` прототипа: рамка `--tl-line`, `--tl-r-lg`, `--tl-sh-pop`),
  `.tl-pop__item` — пункт (подсветка — `[data-highlighted]`), `.tl-pop__sep`, `.tl-pop__label`, `.tl-pop__empty`;
- слои `--tl-z-modal` · `--tl-z-pop` · `--tl-z-tip` · `--tl-z-toast` — выше оверлеев Vuetify;
- анимации по `data-state` / `data-side`, учитывают `prefers-reduced-motion`.

Всплывающее рендерится порталом в `<body>`, поэтому его стили — без `scoped`.

`<TlProvider>` в `app.vue` держит два общих элемента: `TooltipProvider` из Reka (задержка подсказок, без него
`TlTooltip` не работает) и `<TlToaster />` (место для тостов; `:toaster="false"` — не ставить).

Пока живы экраны на Vuetify:

- `TlSelect`, `TlAutocomplete`, `TlMenu`, `TlPopover` работают и внутри `v-dialog`: список поверх окна, Esc
  закрывает только список (его ловит сама выпадашка, до `window` событие не доходит);
- обратное не работает: `v-select`, `v-menu` внутри `TlModal` окажутся под окном. В `TlModal` — только поля Tl*.

Что легко перепутать:

- `TlModal` при открытии ставит фокус на поле с `autofocus`, если оно есть, иначе на само окно — не на крестик.
  `persistent` — клик мимо и Esc не закрывают (окно вздрагивает). Событие `close` — после анимации закрытия.
- `TlSelect`: значение пункта может быть любым, в том числе `''` («Все годы»). `multiple` — `v-model` массивом.
  `searchable` — поле поиска над списком (Reka Listbox в Popover вместо Select); `selectedFirst` — выбранные
  пункты первыми, порядок фиксируется на момент открытия.
- Кнопка в слоте `activator` у `TlMenu` и `trigger` у `TlPopover` должна принимать атрибуты на корневой элемент
  (как `TlButton`, `TlIconButton`).
- Тосты: `const toast = useTlToast(); toast.success('Сохранено')`. Внизу по центру, 5 с, не больше трёх.

## Каркас экрана

```vue
<template>
  <div class="tl-root">
    <TlPageHeader title="Должники">
      <template #meta>Филиал <b>Pro School</b></template>
      <template #actions><TlButton>Выгрузить список</TlButton></template>
    </TlPageHeader>

    <TlPanel title="Семьи с долгом" icon="mdi-account-alert-outline">
      <template #counters><TlCounter label="Отсрочка истекла" :value="expired" hot /></template>
      <TlTable :columns="cols" :rows="rows" row-key="id" clickable
               :row-tone="r => r.expired ? 'danger' : undefined" @row-click="openFamily">
        <template #cell-sum="{ row }"><TlAmount :value="row.sum" tone="debit" /></template>
      </TlTable>
    </TlPanel>
  </div>
</template>
```

## Форма в модалке

```vue
<TlModal v-model="open" title="Приём платежа">
  <div class="tl-form-grid">
    <TlAutocomplete v-model="familyId" class="tl-span-all" label="Семья" required
                    :search="q => $api.family.search(q)" :error="errors.family" />
    <TlInput v-model="sum" label="Сумма, ₴" type="number" mono align="right" required :error="errors.sum" />
    <TlInput v-model="date" label="Дата платежа" type="date" />
  </div>
  <template #footer>
    <TlButton @click="open = false">Отмена</TlButton>
    <TlButton color="brand" variant="solid" :loading="saving" @click="save">Провести</TlButton>
  </template>
</TlModal>
```

## Как добавить компонент

1. Файл `src/runtime/components/Имя.vue`, `<script setup lang="ts">`. Вверху комментарий: что это, какой
   класс прототипа повторяет, пример использования. Импорты — явные (см. «Принципы»).
2. Стили `scoped` с префиксом `tl-имя__…`, только на токенах `--tl-*`.
3. Варианты — через общие оси (`color`, `variant`, `size`, `shape`, `surface`…) и классы из
   `tl-variants.css`, а не через свои названия.
4. Показать компонент в витрине: раздел в `playground/components/kit/*`, матрица вариантов — `<KitMatrix>`,
   блок с подписью пропа — `<KitDemo>`.
5. Новый помощник или composable — экспортировать в `src/runtime/index.ts` и добавить в авто-импорт
   в `src/module.mjs` (списки `UTILS`, `TYPES`, `addImports`).
6. Записать изменение в `CHANGELOG.md` и выпустить версию (см. `README.md` → «Выпуск версии»).
