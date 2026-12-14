<script setup lang="ts" generic="V extends TlValue">
// Выпадающий список на Reka UI Select: филиал, тип документа, способ, фильтры.
// Вид поля как у TlField (size, variant, shape, labelPosition), prefixIcon — иконка слева.
// Список — своя поверхность в стиле TlMenu: стрелки, поиск по первым буквам, Esc,
// у пункта может быть description (серым под подписью).
//   compact  — короткая запись для шапки/фильтров: size="md", без растягивания
//   multiple — несколько значений, v-model — массив; список не закрывается по клику
// Значение пункта может быть любым, в том числе '' («Все годы»): внутри Reka ходят
// индексы пунктов, а не сами значения.
//   searchable    — поле поиска над списком (по началу слова, совпадение подсвечено);
//                   стрелки и Enter работают из поля, Esc закрывает список
//   selectedFirst — при открытии выбранные пункты идут первыми (удобно с multiple);
//                   порядок фиксируется на время открытия, чтобы пункты не прыгали под мышью
// Для поиска по справочнику с сервера — TlAutocomplete.
import { ref, computed, watch, shallowRef } from 'vue'
import { useTlAttrs } from '../composables/useTlAttrs'
import TlField from './Field.vue'
import TlIcon from './Icon.vue'
import {
  ListboxContent,
  ListboxFilter,
  ListboxItem,
  ListboxItemIndicator,
  ListboxRoot,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectViewport,
} from 'reka-ui'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlFieldLook } from '../utils/tlVariant'

defineOptions({ inheritAttrs: false })

const props = defineProps<
  TlFieldLook & {
    items: TlOption<V>[]
    label?: string
    hint?: string
    error?: string | false | null
    success?: string | false | null
    required?: boolean
    optional?: boolean
    placeholder?: string
    prefixIcon?: string
    compact?: boolean
    multiple?: boolean
    searchable?: boolean
    searchPlaceholder?: string
    /** Текст, когда поиск ничего не нашёл. */
    emptyText?: string
    selectedFirst?: boolean
    disabled?: boolean
    id?: string
  }
>()

const model = defineModel<V | V[] | null>()
const { rootAttrs, controlAttrs } = useTlAttrs()
const open = ref(false)

function keyOf(v: V | null | undefined) {
  const i = props.items.findIndex((o) => o.value === v)
  return i >= 0 ? String(i) : ''
}

// Значение для Reka: индекс пункта строкой ('' — ничего не выбрано), массив при multiple.
const key = computed<string | string[]>({
  get() {
    if (props.multiple) {
      const vals = Array.isArray(model.value) ? model.value : []
      return vals.map((v) => keyOf(v)).filter(Boolean)
    }
    return Array.isArray(model.value) ? '' : keyOf(model.value)
  },
  set(k) {
    if (Array.isArray(k)) {
      model.value = k.map((i) => props.items[Number(i)]?.value).filter((v): v is V => v !== undefined)
    } else {
      model.value = !k ? null : (props.items[Number(k)]?.value ?? null)
    }
  },
})

const picked = computed(() => {
  const k = key.value
  return (Array.isArray(k) ? k : k ? [k] : []).map((i) => props.items[Number(i)]).filter(Boolean)
})

// Порядок пунктов — снимок на момент открытия (selectedFirst), дальше фильтр поиска.
const query = ref('')
const order = shallowRef<number[]>([])
function snapshot() {
  const all = props.items.map((_, i) => i)
  if (!props.selectedFirst) return (order.value = all)
  const sel = new Set(picked.value.map((o) => props.items.indexOf(o!)))
  order.value = [...all.filter((i) => sel.has(i)), ...all.filter((i) => !sel.has(i))]
}
watch(
  open,
  (v) => {
    if (!v) return
    query.value = ''
    snapshot()
  },
  { flush: 'sync' },
)
watch(() => props.items, snapshot)

function matches(label: string, q: string) {
  const l = label.toLowerCase()
  return l.startsWith(q) || l.split(/[\s\-–—«»"(]+/).some((w) => w.startsWith(q))
}
const view = computed(() => {
  const q = query.value.trim().toLowerCase()
  return order.value
    .map((i) => ({ i, o: props.items[i]! }))
    .filter(({ o }) => o && (!q || matches(o.label, q)))
})

function parts(label: string) {
  const q = query.value.trim()
  const i = q ? label.toLowerCase().indexOf(q.toLowerCase()) : -1
  if (i < 0) return { before: label, hit: '', after: '' }
  return { before: label.slice(0, i), hit: label.slice(i, i + q.length), after: label.slice(i + q.length) }
}

// Вариант с поиском — Popover + Listbox: фокус в поле поиска, подсветка — на выбранном.
const list = ref<{ highlightSelected?: (e?: Event, scroll?: boolean) => void }>()
const searchEl = ref<{ $el?: HTMLElement }>()
function onSearchOpen(e: Event) {
  e.preventDefault()
  searchEl.value?.$el?.focus({ preventScroll: true })
  list.value?.highlightSelected?.()
}
function onListPick() {
  if (!props.multiple) open.value = false
}

const shown = computed(() => {
  const p = picked.value
  if (!p.length) return ''
  if (!props.multiple || p.length <= 2) return p.map((o) => o!.label).join(', ')
  return `Выбрано: ${p.length}`
})
</script>

<template>
  <TlField
    v-bind="rootAttrs"
    :id="id"
    v-slot="{ id: fid, describedBy, invalid }"
    :label="label"
    :hint="hint"
    :error="error"
    :success="success"
    :required="required"
    :optional="optional"
    :size="size ?? (compact ? 'md' : 'lg')"
    :variant="variant"
    :shape="shape"
    :label-position="labelPosition"
    :label-width="labelWidth"
    :class="{ 'tl-select--compact': compact }"
  >
    <PopoverRoot v-if="searchable" v-model:open="open">
      <PopoverTrigger as-child>
        <button
          v-bind="controlAttrs"
          :id="fid"
          type="button"
          class="tl-control tl-select"
          :class="{ 'tl-control--disabled': disabled, 'tl-select--empty': !shown }"
          :disabled="disabled"
          aria-haspopup="listbox"
          :aria-invalid="invalid || undefined"
          :aria-describedby="describedBy"
        >
          <span v-if="prefixIcon" class="tl-affix"><TlIcon :icon="prefixIcon" /></span>
          <span class="tl-select__value">{{ shown || placeholder }}</span>
          <TlIcon icon="mdi-chevron-down" class="tl-select__arrow" />
        </button>
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent
          class="tl-pop tl-pop--anchor tl-select-pop tl-select-pop--search"
          :class="{ 'tl-select-pop--multi': multiple }"
          align="start"
          :side-offset="4"
          :collision-padding="8"
          @open-auto-focus="onSearchOpen"
          @keydown.esc.stop="open = false"
        >
          <ListboxRoot
            ref="list"
            v-model="key"
            :multiple="multiple"
            :selection-behavior="multiple ? 'toggle' : 'replace'"
            highlight-on-hover
            class="tl-select-pop__lb"
            @update:model-value="onListPick"
          >
            <label class="tl-select-pop__search">
              <TlIcon icon="mdi-magnify" />
              <ListboxFilter ref="searchEl" v-model="query" :placeholder="searchPlaceholder ?? 'Поиск'" />
            </label>
            <ListboxContent class="tl-select-pop__list">
              <ListboxItem
                v-for="{ i, o: it } in view"
                :key="i"
                :value="String(i)"
                :disabled="it.disabled"
                class="tl-pop__item tl-select-pop__item"
                @mousedown.prevent
              >
                <span class="tl-select-pop__text">
                  <span>{{ parts(it.label).before }}<b>{{ parts(it.label).hit }}</b>{{ parts(it.label).after }}</span>
                  <small v-if="it.description">{{ it.description }}</small>
                </span>
                <ListboxItemIndicator class="tl-select-pop__check">
                  <TlIcon icon="mdi-check" />
                </ListboxItemIndicator>
              </ListboxItem>
              <div v-if="!view.length" class="tl-pop__empty">{{ emptyText ?? 'Ничего не найдено' }}</div>
            </ListboxContent>
          </ListboxRoot>
        </PopoverContent>
      </PopoverPortal>
    </PopoverRoot>
    <SelectRoot
      v-else
      v-model="key"
      v-model:open="open"
      :multiple="multiple"
      :disabled="disabled"
      :required="required"
    >
      <SelectTrigger
        v-bind="controlAttrs"
        :id="fid"
        class="tl-control tl-select"
        :class="{ 'tl-control--disabled': disabled, 'tl-select--empty': !shown }"
        :aria-invalid="invalid || undefined"
        :aria-describedby="describedBy"
      >
        <span v-if="prefixIcon" class="tl-affix"><TlIcon :icon="prefixIcon" /></span>
        <span class="tl-select__value">{{ shown || placeholder }}</span>
        <TlIcon icon="mdi-chevron-down" class="tl-select__arrow" />
      </SelectTrigger>
      <SelectPortal>
        <SelectContent
          position="popper"
          class="tl-pop tl-pop--anchor tl-select-pop"
          :class="{ 'tl-select-pop--multi': multiple }"
          :side-offset="4"
          :collision-padding="8"
          @keydown.esc.stop="open = false"
        >
          <SelectViewport>
            <SelectItem
              v-for="{ i, o: it } in view"
              :key="i"
              :value="String(i)"
              :text-value="it.label"
              :disabled="it.disabled"
              class="tl-pop__item tl-select-pop__item"
            >
              <span class="tl-select-pop__text">
                <SelectItemText>{{ it.label }}</SelectItemText>
                <small v-if="it.description">{{ it.description }}</small>
              </span>
              <SelectItemIndicator class="tl-select-pop__check">
                <TlIcon icon="mdi-check" />
              </SelectItemIndicator>
            </SelectItem>
          </SelectViewport>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>
  </TlField>
</template>

<style scoped>
.tl-select {
  cursor: pointer;
  text-align: left;
}
.tl-select:disabled {
  cursor: not-allowed;
}
/* открытый список держит рамку поля «в фокусе» */
.tl-select[data-state='open'] {
  border-color: var(--tl-brand);
  box-shadow: 0 0 0 3px var(--tl-brand-2);
}
.tl-select__value {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tl-select--empty .tl-select__value {
  color: var(--tl-ink-3);
}
.tl-select__arrow {
  flex: none;
  margin-right: -4px;
  font-size: 20px;
  color: var(--tl-ink-3);
  transition: transform var(--tl-dur) var(--tl-ease);
}
.tl-select[data-state='open'] .tl-select__arrow {
  transform: rotate(180deg);
}
.tl-select--compact {
  display: inline-flex;
}
.tl-select--compact .tl-select__value {
  font-weight: 500;
}
</style>

<!-- Список рендерится порталом в <body> — стили без scoped. -->
<style>
.tl-select-pop__item {
  align-items: flex-start;
  padding-right: 34px;
}
.tl-select-pop__text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}
.tl-select-pop__text small {
  font-size: 12.5px;
  color: var(--tl-ink-3);
}
.tl-select-pop__item[data-state='checked'] {
  font-weight: 500;
}
/* multiple: выбранные пункты — с заливкой, не только с галочкой */
.tl-select-pop--multi .tl-select-pop__item[data-state='checked'] {
  background: var(--tl-brand-100);
}
.tl-select-pop--multi .tl-select-pop__item[data-state='checked'][data-highlighted] {
  background: var(--tl-brand-150);
}
.tl-select-pop__item b {
  font-weight: 600;
  color: var(--tl-brand);
}
.tl-select-pop--multi .tl-select-pop__item + .tl-select-pop__item {
  margin-top: 1px;
}

/* searchable: поле поиска сверху, прокручивается только список */
.tl-select-pop--search {
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
}
.tl-select-pop__lb {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.tl-select-pop__search {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border-bottom: 1px solid var(--tl-line-2);
  color: var(--tl-ink-3);
  cursor: text;
}
.tl-select-pop__search .tl-icon {
  font-size: 18px;
}
.tl-select-pop__search input {
  flex: 1;
  min-width: 0;
  height: 40px;
  border: none;
  outline: none;
  background: none;
  color: var(--tl-ink);
  font: inherit;
}
.tl-select-pop__search input::placeholder {
  color: var(--tl-ink-3);
}
.tl-select-pop__list {
  min-height: 0;
  padding: 6px;
  overflow-y: auto;
  overscroll-behavior: contain;
  outline: none;
}
.tl-select-pop__check {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  color: var(--tl-brand);
}
.tl-select-pop__check .tl-icon {
  font-size: 18px;
  color: inherit;
}
</style>
