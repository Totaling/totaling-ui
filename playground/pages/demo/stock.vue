<script setup lang="ts">
// ДЕМО: «Склад → Остатки» на компонентах Tl* с придуманными данными.
// Только для визуального ознакомления: к API не обращается, ничего не сохраняет.
// Набросок будущих блоков страницы. Настоящий экран — в totaling-manager-next: pages/stock/index.vue.
import type { TlColumn, TlOption } from '@totaling/ui/types'

definePageMeta({ layout: 'demo' })
useHead({ title: 'Остатки — демо' })

// ── Точки хранения (как справочник stock/locations) ──
interface Loc {
  id: number
  name: string
  short: string
  kind: 'central' | 'branch' | 'transit'
}
const LOCS: Loc[] = [
  { id: 1, name: 'Центральный склад', short: 'ЦС', kind: 'central' },
  { id: 2, name: 'Pro School', short: 'Pro', kind: 'branch' },
  { id: 3, name: 'White School', short: 'White', kind: 'branch' },
  { id: 4, name: 'Urban School', short: 'Urban', kind: 'branch' },
  { id: 5, name: 'Sugar School', short: 'Sugar', kind: 'branch' },
  { id: 6, name: 'В пути', short: 'В пути', kind: 'transit' },
]
const branches = LOCS.filter((l) => l.kind === 'branch')

// ── Придуманные товары ──
interface Row {
  id: number
  name: string
  sku: string
  category: string
  qty: Record<number, number>
  reserved: number
  received: number
  min: number | null
  price: number
  discounted?: number
}
const rows = ref<Row[]>([
  { id: 1, name: 'Bright Steps 1 — Student’s Book', sku: 'BS1-SB', category: 'Учебники', qty: { 1: 24, 2: 6, 3: 4, 4: 3, 5: 5, 6: 0 }, reserved: 3, received: 80, min: 20, price: 890 },
  { id: 2, name: 'Bright Steps 1 — Workbook', sku: 'BS1-WB', category: 'Тетради', qty: { 1: 30, 2: 8, 3: 6, 4: 2, 5: 7, 6: 0 }, reserved: 1, received: 90, min: 20, price: 420 },
  { id: 3, name: 'Bright Steps 2 — Student’s Book', sku: 'BS2-SB', category: 'Учебники', qty: { 1: 3, 2: 2, 3: 0, 4: 1, 5: 0, 6: 10 }, reserved: 4, received: 60, min: 15, price: 890 },
  { id: 4, name: 'Bright Steps 2 — Workbook', sku: 'BS2-WB', category: 'Тетради', qty: { 1: 12, 2: 3, 3: 2, 4: 0, 5: 1, 6: 10 }, reserved: 0, received: 70, min: 15, price: 420 },
  { id: 5, name: 'Little Owls Starter — Pupil’s Book', sku: 'LO-ST-PB', category: 'Учебники', qty: { 1: 40, 2: 9, 3: 11, 4: 7, 5: 8, 6: 0 }, reserved: 0, received: 120, min: 25, price: 760 },
  { id: 6, name: 'Little Owls Starter — Activity Book', sku: 'LO-ST-AB', category: 'Тетради', qty: { 1: 0, 2: 1, 3: 0, 4: 2, 5: 0, 6: 0 }, reserved: 2, received: 110, min: 25, price: 380 },
  { id: 7, name: 'Pathway Teens B1 — Coursebook', sku: 'PT-B1-CB', category: 'Учебники', qty: { 1: 15, 2: 4, 3: 3, 4: 5, 5: 2, 6: 6 }, reserved: 2, received: 50, min: 10, price: 1150, discounted: 2 },
  { id: 8, name: 'Pathway Teens B1 — Workbook', sku: 'PT-B1-WB', category: 'Тетради', qty: { 1: 18, 2: 5, 3: 3, 4: 4, 5: 3, 6: 6 }, reserved: 0, received: 55, min: 10, price: 540 },
  { id: 9, name: 'Pathway Teens B2 — Coursebook', sku: 'PT-B2-CB', category: 'Учебники', qty: { 1: 6, 2: 1, 3: 2, 4: 0, 5: 1, 6: 0 }, reserved: 1, received: 30, min: 8, price: 1190 },
  { id: 10, name: 'Grammar Garden 3', sku: 'GG-3', category: 'Учебники', qty: { 1: 9, 2: 2, 3: 2, 4: 2, 5: 1, 6: 0 }, reserved: 0, received: 25, min: null, price: 640 },
  { id: 11, name: 'Phonics Fun — Flashcards', sku: 'PF-FC', category: 'Канцелярия', qty: { 1: 14, 2: 3, 3: 2, 4: 3, 5: 2, 6: 0 }, reserved: 0, received: 30, min: 5, price: 310 },
  { id: 12, name: 'Тетрадь Totaling в клетку, 48 л.', sku: 'TT-NB48', category: 'Канцелярия', qty: { 1: 220, 2: 40, 3: 35, 4: 28, 5: 30, 6: 0 }, reserved: 0, received: 500, min: 100, price: 45 },
  { id: 13, name: 'Рюкзак Totaling, синий', sku: 'TT-BAG-B', category: 'Мерч', qty: { 1: 8, 2: 1, 3: 0, 4: 2, 5: 1, 6: 0 }, reserved: 1, received: 20, min: null, price: 1350 },
  { id: 14, name: 'Exam Ready KET — Practice Tests', sku: 'ER-KET', category: 'Учебники', qty: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }, reserved: 5, received: 12, min: 6, price: 980 },
])

const total = (r: Row) => LOCS.reduce((s, l) => s + (r.qty[l.id] ?? 0), 0)
const free = (r: Row) => Math.max(total(r) - r.reserved, 0)
const isBelowMin = (r: Row) => r.min !== null && total(r) < r.min

// ── Фильтры (в демо работают локально) ──
const search = ref('')
const category = ref<string>('')
const location = ref<number>(0)
const belowMin = ref(false)
const showMin = ref(false)

const categoryItems: TlOption<string>[] = [
  { value: '', label: 'Все категории' },
  ...['Учебники', 'Тетради', 'Канцелярия', 'Мерч'].map((c) => ({ value: c, label: c })),
]
const locationItems: TlOption<number>[] = [
  { value: 0, label: 'Все точки' },
  ...LOCS.map((l) => ({ value: l.id, label: l.name })),
]

const visible = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.value.filter(
    (r) =>
      (!q || r.name.toLowerCase().includes(q) || r.sku.toLowerCase().includes(q)) &&
      (!category.value || r.category === category.value) &&
      (!location.value || (r.qty[location.value] ?? 0) > 0) &&
      (!belowMin.value || isBelowMin(r)),
  )
})

const columns = computed<TlColumn[]>(() => [
  { key: 'name', title: 'Товар', width: '99%' },
  ...LOCS.map((l) => ({ key: `loc_${l.id}`, title: l.short, align: 'right' as const, mono: true, nowrap: true })),
  { key: 'total', title: 'Всего', align: 'right', mono: true, nowrap: true },
  { key: 'free', title: 'Свободно', align: 'right', mono: true, nowrap: true },
  { key: 'received', title: 'Получено', align: 'right', mono: true, nowrap: true, optional: true },
  ...(showMin.value ? [{ key: 'min', title: 'Мин. остаток', align: 'right' as const, nowrap: true }] : []),
  { key: 'price', title: 'Цена', align: 'right', nowrap: true },
])

// ── Сводка над таблицей ──
const kpi = computed(() => {
  const all = rows.value
  return {
    count: all.length,
    total: all.reduce((s, r) => s + total(r), 0),
    central: all.reduce((s, r) => s + (r.qty[1] ?? 0), 0),
    transit: all.reduce((s, r) => s + (r.qty[6] ?? 0), 0),
    received: all.reduce((s, r) => s + r.received, 0),
    below: all.filter(isBelowMin).length,
  }
})

// ── Заявки филиалов (сводка потребности) ──
interface Demand {
  id: number
  name: string
  sku?: string
  central: number
  need: Record<number, number>
}
const demand: Demand[] = [
  { id: 1, name: 'Bright Steps 2 — Student’s Book', sku: 'BS2-SB', central: 3, need: { 2: 4, 3: 6, 4: 3, 5: 5 } },
  { id: 2, name: 'Little Owls Starter — Activity Book', sku: 'LO-ST-AB', central: 0, need: { 2: 8, 3: 10, 4: 6, 5: 9 } },
  { id: 3, name: 'Exam Ready KET — Practice Tests', sku: 'ER-KET', central: 0, need: { 3: 3, 4: 2 } },
  { id: 4, name: 'Pathway Teens B2 — Coursebook', sku: 'PT-B2-CB', central: 6, need: { 4: 2, 5: 1 } },
  { id: 5, name: 'Bright Steps 2 — Workbook', sku: 'BS2-WB', central: 12, need: { 2: 3, 3: 4, 5: 4 } },
  { id: 6, name: 'Словарь в картинках (нет в каталоге)', central: 0, need: { 2: 2 } },
]
const demandTotal = (d: Demand) => Object.values(d.need).reduce((s, n) => s + n, 0)
const demandCols: TlColumn[] = [
  { key: 'name', title: 'Товар', width: '99%' },
  { key: 'central', title: 'На ЦС', align: 'right', mono: true, nowrap: true },
  ...branches.map((b) => ({ key: `need_${b.id}`, title: b.short, align: 'right' as const, mono: true, nowrap: true })),
  { key: 'total', title: 'Всего нужно', align: 'right', mono: true, nowrap: true },
]

// ── Окно «Ввести остатки» (в демо — только вид) ──
const openingOpen = ref(false)
const openingRows = ref([
  { product: 1, location: 1, qty: 20, cost: 610 },
  { product: 5, location: 4, qty: 6, cost: null as number | null },
])
const productItems: TlOption<number>[] = rows.value.map((r) => ({ value: r.id, label: `${r.name} (${r.sku})` }))
const pointItems: TlOption<number>[] = LOCS.filter((l) => l.kind !== 'transit').map((l) => ({ value: l.id, label: l.name }))
</script>

<template>
  <div class="tl-root stock">
    <TlNotice color="amber" title="Демо-страница" size="sm">
      Придуманные данные для визуального ознакомления. Ничего не сохраняется, к серверу запросов нет.
      Настоящий экран — «Склад → Остатки».
    </TlNotice>

    <TlPageHeader title="Остатки" icon="mdi-warehouse" subtitle="Сколько чего и где лежит">
      <template #actions>
        <TlButton icon="mdi-tray-arrow-down" @click="openingOpen = true">Ввести остатки</TlButton>
        <TlButton color="brand" variant="solid" icon="mdi-book-open-variant">Товары</TlButton>
      </template>
    </TlPageHeader>

    <p class="stock__lead">
      Количество нигде не хранится: остаток считается из движений — приходов, переводов и продаж.
      Пока документов нет, единственный способ завести количество — «Ввести остатки»: это операция
      внедрения, пересчёта полки в системе не будет.
    </p>

    <div class="stock__kpis">
      <TlStat label="Позиций" :value="kpi.count" />
      <TlStat label="Всего в наличии" :value="kpi.total" />
      <TlStat label="На центральном" :value="kpi.central" />
      <TlStat v-if="kpi.transit" label="В пути" :value="kpi.transit" tone="amber" />
      <TlStat label="Получено всего" :value="kpi.received" />
      <TlStat v-if="kpi.below" label="Ниже минимума" :value="kpi.below" tone="red" />
    </div>

    <TlPanel title="Товары по точкам" icon="mdi-package-variant-closed">
      <template #counters>
        <TlCounter label="показано" :value="visible.length" size="sm" />
        <TlCounter v-if="kpi.below" label="ниже минимума" :value="kpi.below" size="sm" hot />
      </template>

      <div class="stock__filters">
        <TlInput v-model="search" class="stock__search" prefix-icon="mdi-magnify" placeholder="Поиск по названию или артикулу" size="md" clearable />
        <TlSelect v-model="category" :items="categoryItems" compact />
        <TlSelect v-model="location" :items="locationItems" compact />
        <TlCheckbox v-model="belowMin" label="Ниже минимума" />
        <TlSwitch v-model="showMin" label="Показать пороги" />
      </div>

      <TlTable
        :columns="columns"
        :rows="visible"
        row-key="id"
        head="upper"
        clickable
        sticky-head
        max-height="640px"
        empty-text="Под фильтр ничего не попало"
      >
        <template #cell-name="{ row }">
          <div class="stock__name">{{ row.name }}</div>
          <div class="stock__meta">
            <span class="tl-num">{{ row.sku }}</span> · {{ row.category }}
            <TlBadge v-if="row.discounted" size="xs" color="amber">уценённых {{ row.discounted }}</TlBadge>
          </div>
        </template>

        <template v-for="l in LOCS" :key="l.id" #[`cell-loc_${l.id}`]="{ row }">
          <span v-if="row.qty[l.id]" :class="{ stock__transit: l.kind === 'transit' }">{{ row.qty[l.id] }}</span>
          <span v-else class="stock__zero">—</span>
        </template>

        <template #cell-total="{ row }">
          <b :class="{ stock__low: isBelowMin(row) }">{{ total(row) }}</b>
        </template>

        <template #cell-free="{ row }">
          <span :class="row.reserved ? 'stock__held' : 'stock__dim'">{{ free(row) }}</span>
          <div v-if="row.reserved" class="stock__meta">{{ row.reserved }} ждут</div>
        </template>

        <template #cell-received="{ row }">
          <span class="stock__dim">{{ row.received }}</span>
        </template>

        <template #cell-min="{ row }">
          <TlInput v-model.number="row.min" type="number" placeholder="—" mono align="right" size="xs" class="stock__min" @click.stop />
        </template>

        <template #cell-price="{ row }">
          <TlAmount :value="row.price" />
        </template>
      </TlTable>
    </TlPanel>

    <TlNotice color="blue" size="sm">
      Закупочная стоимость в обзоре не показывается никогда — здесь только количество.
      Себестоимость доступна супер админу на карточке товара и в отчёте по марже.
    </TlNotice>

    <TlPanel
      title="Заявки филиалов"
      icon="mdi-cart-arrow-down"
      subtitle="что нужно купить или привезти. Строка уменьшается, когда администратор закрывает её при приёме на свой филиал, — не когда товар пришёл на ЦС"
    >
      <template #counters>
        <TlCounter label="позиций" :value="demand.length" size="sm" />
      </template>
      <template #actions>
        <TlButton variant="ghost" size="sm" color="brand" icon-end="mdi-arrow-right">Открыть заявки</TlButton>
      </template>

      <TlTable :columns="demandCols" :rows="demand" row-key="id" head="upper">
        <template #cell-name="{ row }">
          <div class="stock__name">{{ row.name }}</div>
          <div v-if="row.sku" class="stock__meta tl-num">{{ row.sku }}</div>
        </template>
        <template #cell-central="{ row }">
          <span v-if="row.central">{{ row.central }}</span>
          <TlBadge v-else size="xs" color="red">0 · закупить</TlBadge>
        </template>
        <template v-for="b in branches" :key="b.id" #[`cell-need_${b.id}`]="{ row }">
          <span v-if="row.need[b.id]">{{ row.need[b.id] }}</span>
          <span v-else class="stock__zero">—</span>
        </template>
        <template #cell-total="{ row }">
          <b class="stock__need">{{ demandTotal(row) }}</b>
        </template>
      </TlTable>

      <template #footer>
        <span class="stock__dim">
          Остаток на ЦС есть — строка читается как «доставьте». Нет (красный) — «закупите у поставщика».
        </span>
      </template>
    </TlPanel>

    <TlModal v-model="openingOpen" title="Ввод начальных остатков" size="xl" icon="mdi-tray-arrow-down">
      <p class="stock__dim stock__mb">
        Что лежит на полках на момент запуска. Строки попадут в журнал движений документом
        «Ввод начальных остатков» — потом их можно будет только сторнировать, но не переписать.
      </p>

      <div v-for="(r, i) in openingRows" :key="i" class="stock__orow">
        <TlSelect v-model="r.product" :items="productItems" label="Товар" size="md" />
        <TlSelect v-model="r.location" :items="pointItems" label="Точка" size="md" />
        <TlInput v-model.number="r.qty" type="number" label="Кол-во" mono align="right" size="md" />
        <TlInput
          v-model.number="r.cost"
          type="number"
          label="Закупка"
          suffix="₴"
          mono
          align="right"
          size="md"
          :disabled="r.location !== 1"
          :hint="r.location !== 1 ? 'только для ЦС' : undefined"
        />
        <TlIconButton icon="mdi-close" label="Убрать строку" variant="ghost" size="sm" :disabled="openingRows.length === 1" @click="openingRows.splice(i, 1)" />
      </div>

      <TlButton variant="ghost" size="sm" icon="mdi-plus" @click="openingRows.push({ product: 1, location: 1, qty: 1, cost: null })">
        Добавить строку
      </TlButton>
      <TlInput label="Комментарий к вводу" class="stock__mt" size="md" />

      <template #footer>
        <TlButton @click="openingOpen = false">Отмена</TlButton>
        <TlButton color="brand" variant="solid" @click="openingOpen = false">Записать</TlButton>
      </template>
    </TlModal>
  </div>
</template>

<style scoped>
.stock {
  display: flex;
  flex-direction: column;
  gap: var(--tl-gap);
}

.stock__lead {
  max-width: 76ch;
  color: var(--tl-ink-2);
  margin: 0;
}

.stock__kpis {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--tl-gap);
}

.stock__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--tl-line);
}

.stock__search {
  flex: 1 1 280px;
  max-width: 360px;
}

.stock__name {
  font-weight: 500;
}

.stock__meta {
  font-size: 12.5px;
  color: var(--tl-ink-3);
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.stock__zero,
.stock__dim {
  color: var(--tl-ink-3);
}

.stock__transit {
  color: var(--tl-amber-ink);
  font-weight: 600;
}

.stock__low {
  color: var(--tl-red);
}

.stock__held {
  color: var(--tl-amber-ink);
  font-weight: 600;
}

.stock__need {
  font-size: 1.05rem;
}

.stock__min {
  width: 84px;
  margin-left: auto;
}

.stock__orow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 190px 100px 130px auto;
  gap: 12px;
  align-items: end;
  margin-bottom: 12px;
}

.stock__mb {
  margin: 0 0 16px;
}

.stock__mt {
  margin-top: 16px;
}
</style>
