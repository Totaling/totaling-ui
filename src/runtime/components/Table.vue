<script setup lang="ts" generic="T extends Record<string, any>">
// Таблица списка. Ставится внутрь TlPanel: свои внешние рамки не рисует.
//
//   density    compact | default | comfortable  (dense — устаревшая запись compact)
//   head       plain (как в прототипе) | tinted (серая шапка) | upper (заглавные, как на складе) | none
//   striped    — «зебра»; bordered — вертикальные линии между колонками
//   hover      — подсветка строки при наведении (по умолч. да)
//   stickyHead + maxHeight — шапка прилипает, тело прокручивается
//   selectable — флажки выбора строк (v-model:selected — массив ключей)
//   колонка sortable — сортировка по клику на заголовок (v-model:sort)
//   rowTone(row) — подсветка строки: danger (розовая с красной полосой), muted (серый текст)
//              или любой цвет набора: brand | green | amber | blue | red …
//   stack      — на ширине ≤ 900px строки становятся карточками
//
// Ячейки — слотами `cell-<key>` (row, value). Без слота выводится row[key].
import { computed } from 'vue'
import type { TlColumn } from '../utils/tlTypes'
import type { TlColor, TlDensity } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import TlSpinner from './Spinner.vue'

type Tone = 'danger' | 'muted' | TlColor | undefined
type SortState = { key: string; dir: 'asc' | 'desc' } | null

const props = withDefaults(
  defineProps<{
    columns: (TlColumn & { sortable?: boolean })[]
    rows: T[]
    rowKey?: keyof T | ((row: T) => string | number)
    rowTone?: (row: T) => Tone
    clickable?: boolean
    loading?: boolean
    emptyText?: string
    stack?: boolean
    density?: TlDensity
    dense?: boolean
    head?: 'plain' | 'tinted' | 'upper' | 'none'
    striped?: boolean
    bordered?: boolean
    hover?: boolean
    stickyHead?: boolean
    maxHeight?: string
    selectable?: boolean
  }>(),
  { emptyText: 'Записей нет', stack: true, density: 'default', head: 'plain', hover: true },
)

const emit = defineEmits<{ 'row-click': [row: T] }>()
const selected = defineModel<(string | number)[]>('selected', { default: () => [] })
const sort = defineModel<SortState>('sort', { default: null })

const dens = computed(() => (props.dense ? 'compact' : props.density))

function keyOf(row: T, i: number): string | number {
  if (!props.rowKey) return i
  return typeof props.rowKey === 'function' ? props.rowKey(row) : (row[props.rowKey] as string | number)
}

const sorted = computed(() => {
  const s = sort.value
  if (!s) return props.rows
  const k = s.key
  return [...props.rows].sort((a, b) => {
    const x = a[k]
    const y = b[k]
    const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'ru', { numeric: true })
    return s.dir === 'asc' ? r : -r
  })
})

function toggleSort(c: TlColumn & { sortable?: boolean }) {
  if (!c.sortable) return
  const s = sort.value
  sort.value = !s || s.key !== c.key ? { key: c.key, dir: 'asc' } : s.dir === 'asc' ? { key: c.key, dir: 'desc' } : null
}

const allKeys = computed(() => sorted.value.map((r, i) => keyOf(r, i)))
const allOn = computed(() => allKeys.value.length > 0 && allKeys.value.every((k) => selected.value.includes(k)))
const someOn = computed(() => !allOn.value && allKeys.value.some((k) => selected.value.includes(k)))

function toggleAll() {
  selected.value = allOn.value ? [] : [...allKeys.value]
}
function toggleRow(k: string | number) {
  selected.value = selected.value.includes(k) ? selected.value.filter((x) => x !== k) : [...selected.value, k]
}

function toneClass(row: T) {
  const t = props.rowTone?.(row)
  if (!t) return ''
  if (t === 'danger') return 'tl-row--tone tl-c-red'
  if (t === 'muted') return 'tl-row--muted'
  return `tl-row--tone tl-c-${t}`
}

function onRowKey(e: KeyboardEvent, row: T) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    emit('row-click', row)
  }
}

const colCount = computed(() => props.columns.length + (props.selectable ? 1 : 0))
</script>

<template>
  <div
    class="tl-tbl-wrap"
    :class="[
      `tl-tbl--${dens}`,
      `tl-tbl--head-${head}`,
      { 'tl-tbl--stack': stack, 'tl-tbl--striped': striped, 'tl-tbl--bordered': bordered, 'tl-tbl--hover': hover, 'tl-tbl--sticky': stickyHead },
    ]"
    :style="maxHeight ? { maxHeight, overflowY: 'auto' } : undefined"
  >
    <table class="tl-tbl">
      <thead v-if="head !== 'none'">
        <tr>
          <th v-if="selectable" class="tl-tbl__sel" scope="col">
            <input
              type="checkbox"
              :checked="allOn"
              :indeterminate="someOn"
              aria-label="Выбрать все"
              @change="toggleAll"
            />
          </th>
          <th
            v-for="c in columns"
            :key="c.key"
            scope="col"
            :class="[`tl-a-${c.align ?? 'left'}`, { 'tl-opt': c.optional, 'tl-th--sort': c.sortable }]"
            :style="c.width ? { width: c.width } : undefined"
            :aria-sort="sort?.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined"
            @click="toggleSort(c)"
          >
            {{ c.title }}
            <TlIcon
              v-if="c.sortable"
              class="tl-th__arrow"
              :class="{ 'tl-th__arrow--on': sort?.key === c.key }"
              :icon="sort?.key === c.key && sort.dir === 'desc' ? 'mdi-arrow-down' : 'mdi-arrow-up'"
            />
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td :colspan="colCount" class="tl-tbl__state">
            <TlSpinner :size="22" />
          </td>
        </tr>
        <tr v-else-if="!rows.length">
          <td :colspan="colCount" class="tl-tbl__state">
            <slot name="empty">{{ emptyText }}</slot>
          </td>
        </tr>
        <template v-else>
          <tr
            v-for="(row, i) in sorted"
            :key="keyOf(row, i)"
            :class="[toneClass(row), { 'tl-row--click': clickable, 'tl-row--sel': selected.includes(keyOf(row, i)) }]"
            :tabindex="clickable ? 0 : undefined"
            @click="clickable && emit('row-click', row)"
            @keydown="clickable && onRowKey($event, row)"
          >
            <td v-if="selectable" class="tl-tbl__sel" @click.stop>
              <input
                type="checkbox"
                :checked="selected.includes(keyOf(row, i))"
                aria-label="Выбрать строку"
                @change="toggleRow(keyOf(row, i))"
              />
            </td>
            <td
              v-for="c in columns"
              :key="c.key"
              :data-label="c.title"
              :class="[`tl-a-${c.align ?? 'left'}`, { 'tl-opt': c.optional, 'tl-num': c.mono, 'tl-nowrap': c.nowrap }]"
            >
              <slot :name="`cell-${c.key}`" :row="row" :value="row[c.key]">{{ row[c.key] ?? '—' }}</slot>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.tl-tbl-wrap {
  --py: 13px;
  overflow-x: auto;
  font-family: var(--tl-font);
}
.tl-tbl--compact {
  --py: 8px;
}
.tl-tbl--comfortable {
  --py: 18px;
}
.tl-tbl {
  width: 100%;
  border-collapse: collapse;
  color: var(--tl-ink);
}
.tl-tbl th {
  padding: 11px 14px;
  border-bottom: 1px solid var(--tl-line-2);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--tl-ink-3);
  text-align: left;
  white-space: nowrap;
}
.tl-tbl--head-tinted th {
  background: var(--tl-head);
  border-bottom-color: var(--tl-line);
}
.tl-tbl--head-upper th {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--tl-ink-2);
  border-bottom: 2px solid var(--tl-line);
}
.tl-tbl--sticky th {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--tl-card);
}
.tl-tbl--sticky.tl-tbl--head-tinted th {
  background: var(--tl-head);
}
.tl-th--sort {
  cursor: pointer;
  user-select: none;
}
.tl-th--sort:hover {
  color: var(--tl-ink);
}
.tl-th__arrow {
  font-size: 13px;
  opacity: 0;
  transition: opacity 0.12s;
}
.tl-th--sort:hover .tl-th__arrow {
  opacity: 0.5;
}
.tl-th__arrow--on {
  opacity: 1 !important;
  color: var(--tl-brand);
}
.tl-tbl td {
  padding: var(--py) 14px;
  border-bottom: 1px solid var(--tl-line-2);
  font-size: 14.5px;
  vertical-align: middle;
}
.tl-tbl--compact .tl-tbl td {
  font-size: 14px;
}
.tl-tbl th:first-child,
.tl-tbl td:first-child {
  padding-left: 22px;
}
.tl-tbl th:last-child,
.tl-tbl td:last-child {
  padding-right: 22px;
}
.tl-tbl--bordered .tl-tbl th + th,
.tl-tbl--bordered .tl-tbl td + td {
  border-left: 1px solid var(--tl-line-2);
}
.tl-tbl tbody tr:last-child td {
  border-bottom: none;
}
.tl-tbl--striped .tl-tbl tbody tr:nth-child(even) {
  background: var(--tl-head);
}
.tl-tbl tbody tr {
  transition: background 0.12s;
}
.tl-tbl--hover .tl-tbl tbody tr:hover {
  background: var(--tl-head);
}
.tl-tbl__sel {
  width: 1%;
  padding-right: 4px !important;
}
.tl-tbl__sel input {
  width: 16px;
  height: 16px;
  accent-color: var(--tl-brand);
  cursor: pointer;
  vertical-align: middle;
}
.tl-row--sel {
  background: var(--tl-brand-3) !important;
}
.tl-a-right {
  text-align: right !important;
}
.tl-a-center {
  text-align: center !important;
}
.tl-nowrap {
  white-space: nowrap;
}
.tl-tbl__state {
  padding: 34px 20px !important;
  text-align: center !important;
  color: var(--tl-ink-3);
  font-size: 15px;
}
.tl-row--click {
  cursor: pointer;
}
.tl-row--click:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--tl-ring-color);
}
.tl-tbl tbody tr.tl-row--tone,
.tl-tbl--striped .tl-tbl tbody tr.tl-row--tone {
  background: var(--c-wash);
}
.tl-tbl tbody tr.tl-row--tone.tl-c-red {
  background: var(--tl-red-bg);
}
.tl-tbl--hover .tl-tbl tbody tr.tl-row--tone:hover {
  background: var(--c-soft);
}
.tl-row--tone td:first-child {
  box-shadow: inset 4px 0 0 var(--c-solid);
}
.tl-row--muted td {
  color: var(--tl-ink-3);
}

@media (max-width: 1100px) {
  .tl-opt {
    display: none;
  }
}

/* Узкий экран: строка — карточка, подпись колонки рядом со значением. */
@media (max-width: 900px) {
  .tl-tbl--stack .tl-tbl thead {
    display: none;
  }
  .tl-tbl--stack .tl-tbl tr {
    display: block;
    padding: 11px 16px 9px;
    border-bottom: 1px solid var(--tl-line-2);
  }
  .tl-tbl--stack .tl-tbl tbody tr:last-child {
    border-bottom: none;
  }
  .tl-tbl--stack .tl-tbl td {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 3px 0 !important;
    border: none !important;
    text-align: right;
    white-space: normal;
  }
  .tl-tbl--stack .tl-tbl td::before {
    content: attr(data-label);
    flex: none;
    font-size: 12.5px;
    color: var(--tl-ink-3);
    text-align: left;
  }
  .tl-tbl--stack .tl-tbl td:first-child,
  .tl-tbl--stack .tl-tbl td.tl-tbl__sel + td {
    display: block;
    text-align: left;
    font-weight: 500;
  }
  .tl-tbl--stack .tl-tbl td:first-child::before,
  .tl-tbl--stack .tl-tbl td.tl-tbl__sel + td::before,
  .tl-tbl--stack .tl-tbl td.tl-tbl__state::before {
    content: none;
  }
  .tl-tbl--stack .tl-tbl td.tl-tbl__state {
    display: block;
  }
  .tl-tbl--stack .tl-row--tone {
    box-shadow: inset 4px 0 0 var(--c-solid);
  }
  .tl-tbl--stack .tl-row--tone td:first-child {
    box-shadow: none;
  }
}
</style>
