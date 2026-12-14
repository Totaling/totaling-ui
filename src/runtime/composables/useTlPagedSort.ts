// Только оформление (Tl*): сортировка по клику на заголовок и страницы по perPage —
// то, что раньше делал v-data-table. TlTable сам не листает, поэтому режем здесь.
// Ключ колонки может быть путём через точку ('office.name'), как в headers Vuetify;
// value(row, key) — своё значение для сортировки (undefined → берём по ключу).
import { ref, computed, watch } from 'vue'
import type { Ref } from 'vue'

export type TlSortState = { key: string; dir: 'asc' | 'desc' } | null

function pick(row: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o == null ? o : (o as Record<string, unknown>)[k]), row)
}

export function useTlPagedSort<T>(rows: Ref<T[]>, perPage: number, value?: (row: T, key: string) => unknown) {
  const sort = ref<TlSortState>(null)
  const page = ref(1)

  const sortedRows = computed(() => {
    const st = sort.value
    if (!st) return rows.value
    const val = (r: T) => {
      const v = value?.(r, st.key)
      return v !== undefined ? v : pick(r, st.key)
    }
    return [...rows.value].sort((a, b) => {
      const x = val(a)
      const y = val(b)
      const r =
        typeof x === 'number' && typeof y === 'number'
          ? x - y
          : String(x ?? '').localeCompare(String(y ?? ''), 'ru', { numeric: true })
      return st.dir === 'asc' ? r : -r
    })
  })

  const pageCount = computed(() => Math.max(1, Math.ceil(sortedRows.value.length / perPage)))
  const pageRows = computed(() => sortedRows.value.slice((page.value - 1) * perPage, page.value * perPage))
  const rangeLabel = computed(() => {
    const n = sortedRows.value.length
    return `${(page.value - 1) * perPage + 1}–${Math.min(page.value * perPage, n)} из ${n}`
  })
  watch([rows, sort], () => (page.value = 1))

  return { sort, page, pageCount, pageRows, rangeLabel }
}
