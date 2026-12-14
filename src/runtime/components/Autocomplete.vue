<script setup lang="ts" generic="V extends TlValue">
// Поле с подсказками (.ac): выбор из большого справочника по первым буквам.
// Поведение — как у поля «Семья» в приёме платежа из прототипа:
//   • список появляется только после ввода minChars символов;
//   • стрелки ↑/↓ — по списку, Enter — выбрать, Esc — закрыть только список
//     (окно вокруг остаётся открытым);
//   • совпавшее начало подсвечивается;
//   • правка текста после выбора сбрасывает выбор (v-model → null).
//
// Источник данных — либо `items` (фильтр по началу слова на клиенте),
// либо `search` (запрос к API, с задержкой debounce мс).
//
//   <TlAutocomplete v-model="familyId" label="Семья" :search="q => $api.family.search(q)"
//                   placeholder="Начните вводить фамилию" @select="onFamily" />
//
// Клавиатура, ARIA и позиционирование — Reka UI Combobox; список рендерится порталом
// и не обрезается внутри модалки, у нижнего края экрана открывается вверх.
import { ref, computed, watch, shallowRef, nextTick, onBeforeUnmount } from 'vue'
import { useTlAttrs } from '../composables/useTlAttrs'
import TlField from './Field.vue'
import TlIcon from './Icon.vue'
import TlSpinner from './Spinner.vue'
import {
  ComboboxAnchor,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxPortal,
  ComboboxRoot,
  ComboboxViewport,
} from 'reka-ui'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlFieldLook } from '../utils/tlVariant'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<
    TlFieldLook & {
    items?: TlOption<V>[]
    search?: (query: string) => Promise<TlOption<V>[]> | TlOption<V>[]
    label?: string
    placeholder?: string
    hint?: string
    error?: string | false | null
    required?: boolean
    minChars?: number
    debounce?: number
    max?: number
    /** Текст, когда ничего не найдено. */
    emptyText?: string
    /** Иконка слева; по умолчанию лупа. Пустая строка — без иконки. */
    prefixIcon?: string
    clearable?: boolean
    disabled?: boolean
    id?: string
  }
  >(),
  { minChars: 1, debounce: 200, max: 6, emptyText: 'Ничего не найдено', prefixIcon: 'mdi-magnify' },
)

const emit = defineEmits<{ select: [option: TlOption<V> | null] }>()
const model = defineModel<V | null>()
const { rootAttrs, controlAttrs } = useTlAttrs()

const query = ref('')
// shallowRef: список заменяется целиком, а глубокая реактивность ломала бы
// обобщённый тип V (UnwrapRef).
const options = shallowRef<TlOption<V>[]>([])
const open = ref(false)
const loading = ref(false)
const root = ref<{ highlightFirstItem?: () => void }>()
let timer: ReturnType<typeof setTimeout> | undefined
let reqNo = 0

// Внешнее значение → текст в поле (например, при редактировании записи).
watch(
  () => model.value,
  (v) => {
    if (v === null || v === undefined) return
    const found = props.items?.find((o) => o.value === v) ?? options.value.find((o) => o.value === v)
    if (found && found.label !== query.value) query.value = found.label
  },
  { immediate: true },
)

const enough = () => query.value.trim().length >= props.minChars

function localFilter(q: string) {
  const needle = q.trim().toLowerCase()
  return (props.items ?? []).filter((o) =>
    o.label
      .toLowerCase()
      .split(/[\s\-–—«»"(]+/)
      .some((w) => w.startsWith(needle)) || o.label.toLowerCase().startsWith(needle),
  )
}

async function runSearch(q: string) {
  timer = undefined
  const my = ++reqNo
  loading.value = true
  try {
    const res = props.search ? await props.search(q) : localFilter(q)
    if (my !== reqNo) return // пришёл ответ на устаревший запрос
    options.value = res.slice(0, props.max)
    open.value = true
    await nextTick()
    root.value?.highlightFirstItem?.()
  } finally {
    if (my === reqNo) loading.value = false
  }
}

function onQuery(v: string) {
  query.value = v
  if (model.value !== null && model.value !== undefined) {
    model.value = null
    emit('select', null)
  }
  clearTimeout(timer)
  timer = undefined
  if (!enough()) {
    reqNo++ // ответ на уже ненужный запрос не откроет список
    loading.value = false
    open.value = false
    options.value = []
    return
  }
  timer = setTimeout(() => runSearch(v), props.search ? props.debounce : 0)
}

// Reka просит открыть список (ввод, стрелка вниз). Открываем, только когда набрано
// minChars символов; при вводе список откроет сам поиск после задержки.
function onOpen(v: boolean) {
  if (!v) {
    open.value = false
    return
  }
  if (!enough() || timer) return
  if (options.value.length) open.value = true
  else runSearch(query.value)
}

// Внутри Reka ходят индексы текущей выдачи, а не сами значения.
const pickedKey = computed(() => {
  const i = options.value.findIndex((o) => o.value === model.value)
  return i >= 0 ? String(i) : ''
})

function onPick(key: unknown) {
  const o = options.value[Number(key)]
  if (!o || o.disabled) return
  model.value = o.value
  query.value = o.label
  open.value = false
  emit('select', o)
}

// Esc при открытом списке закрывает только список: дальше событие не пускаем,
// иначе окно вокруг (TlModal, v-dialog — он слушает Esc на window) закроется тоже.
function onEsc(e: KeyboardEvent) {
  if (!open.value) return
  e.stopPropagation()
  open.value = false
}

function clear() {
  clearTimeout(timer)
  timer = undefined
  reqNo++
  loading.value = false
  query.value = ''
  options.value = []
  open.value = false
  if (model.value !== null && model.value !== undefined) {
    model.value = null
    emit('select', null)
  }
}

function parts(label: string) {
  const q = query.value.trim()
  const i = label.toLowerCase().indexOf(q.toLowerCase())
  if (!q || i < 0) return { before: label, hit: '', after: '' }
  return { before: label.slice(0, i), hit: label.slice(i, i + q.length), after: label.slice(i + q.length) }
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <TlField
    v-bind="rootAttrs"
    :id="id"
    v-slot="{ id: fid, describedBy, invalid }"
    :label="label"
    :hint="hint"
    :error="error"
    :required="required"
    :size="size"
    :variant="variant"
    :shape="shape"
    :label-position="labelPosition"
    :label-width="labelWidth"
  >
    <ComboboxRoot
      ref="root"
      class="tl-ac"
      :model-value="pickedKey"
      :open="open"
      :disabled="disabled"
      ignore-filter
      highlight-on-hover
      :reset-search-term-on-blur="false"
      :reset-search-term-on-select="false"
      @update:model-value="onPick"
      @update:open="onOpen"
    >
      <ComboboxAnchor as-child>
        <div class="tl-control" :class="{ 'tl-control--disabled': disabled }">
          <span v-if="prefixIcon" class="tl-affix"><TlIcon :icon="prefixIcon" /></span>
          <ComboboxInput
            v-bind="controlAttrs"
            :id="fid"
            :model-value="query"
            :placeholder="placeholder"
            :disabled="disabled"
            :aria-invalid="invalid || undefined"
            :aria-describedby="describedBy"
            @update:model-value="onQuery"
            @keydown.esc="onEsc"
          />
          <TlSpinner v-if="loading" :size="16" color="current" class="tl-ac__spin" />
          <button
            v-else-if="clearable && query && !disabled"
            type="button"
            class="tl-affix tl-affix--btn"
            aria-label="Очистить"
            @mousedown.prevent="clear"
          >
            <TlIcon icon="mdi-close" size="16" />
          </button>
        </div>
      </ComboboxAnchor>
      <ComboboxPortal>
        <ComboboxContent
          position="popper"
          class="tl-pop tl-pop--anchor tl-ac-pop"
          :side-offset="4"
          :collision-padding="8"
        >
          <ComboboxViewport>
            <ComboboxItem
              v-for="(o, i) in options"
              :key="`${i}-${o.value}`"
              :value="String(i)"
              :text-value="o.label"
              :disabled="o.disabled"
              class="tl-pop__item tl-ac-pop__item"
            >
              <span class="tl-ac-pop__l">
                {{ parts(o.label).before }}<b>{{ parts(o.label).hit }}</b>{{ parts(o.label).after }}
              </span>
              <small v-if="o.description">{{ o.description }}</small>
            </ComboboxItem>
            <ComboboxEmpty class="tl-pop__empty">{{ emptyText }}</ComboboxEmpty>
          </ComboboxViewport>
        </ComboboxContent>
      </ComboboxPortal>
    </ComboboxRoot>
  </TlField>
</template>

<style scoped>
.tl-ac__spin {
  flex: none;
  color: var(--tl-brand);
}
</style>

<!-- Список рендерится порталом в <body> — стили без scoped. -->
<style>
.tl-ac-pop {
  max-height: min(280px, var(--reka-popper-available-height, 280px));
}
.tl-ac-pop__item {
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 9px 12px;
}
.tl-ac-pop__l {
  min-width: 0;
}
.tl-ac-pop__item b {
  font-weight: 600;
  color: var(--tl-brand);
}
.tl-ac-pop__item small {
  font-size: 12.5px;
  color: var(--tl-ink-3);
  white-space: nowrap;
}
</style>
