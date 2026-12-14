<script setup lang="ts">
import type { TlColumn } from '@totaling/ui/types'
import { TL_DENSITIES } from '@totaling/ui/runtime'

interface Debtor {
  id: number
  family: string
  student: string
  debt: number
  days: number
  branch: string
}

const cols: (TlColumn & { sortable?: boolean })[] = [
  { key: 'family', title: 'Семья', sortable: true },
  { key: 'student', title: 'Ученик', optional: true },
  { key: 'days', title: 'Дней', align: 'right', mono: true, sortable: true, nowrap: true },
  { key: 'debt', title: 'Долг', align: 'right', sortable: true, nowrap: true },
]

const rows: Debtor[] = [
  { id: 1, family: 'Коваленко', student: 'Маша, 8 лет', debt: 2400, days: 12, branch: 'Центр' },
  { id: 2, family: 'Шевчук', student: 'Тарас, 10 лет', debt: 1200, days: 3, branch: 'Центр' },
  { id: 3, family: 'Бойко', student: 'Аня, 7 лет', debt: 4800, days: 31, branch: 'Левый берег' },
  { id: 4, family: 'Литвин', student: 'Олег, 12 лет', debt: 650, days: 1, branch: 'Центр' },
]

const tone = (r: Debtor) => (r.days > 30 ? 'danger' : r.days > 10 ? 'amber' : undefined)
const selected = ref<(string | number)[]>([2])
const sort = ref<{ key: string; dir: 'asc' | 'desc' } | null>({ key: 'debt', dir: 'desc' })
const heads = ['plain', 'tinted', 'upper'] as const
const many = Array.from({ length: 14 }, (_, i) => ({ ...rows[i % 4]!, id: i + 1 }))
const rowTones = ['default', 'danger', 'brand', 'green', 'amber', 'blue'] as const
</script>

<template>
  <div>
    <KitH code="TlTable">Таблица</KitH>
    <KitDemo title="Шапка таблицы" prop="head">
      <div class="tl-grid tl-grid-3">
        <TlPanel v-for="h in heads" :key="h" :title="`head: ${h}`" :padded="false" header="plain">
          <TlTable :columns="cols.slice(0, 3)" :rows="rows.slice(0, 3)" row-key="id" :head="h" />
        </TlPanel>
      </div>
    </KitDemo>
    <KitDemo title="Плотность" prop="density">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <TlPanel v-for="d in TL_DENSITIES" :key="d" :title="d" :padded="false" header="plain">
          <TlTable :columns="cols.slice(0, 3)" :rows="rows.slice(0, 3)" row-key="id" :density="d" />
        </TlPanel>
      </div>
    </KitDemo>
    <KitDemo title="Зебра, рамки, выбор строк, сортировка, тон строки" prop="striped · bordered · selectable · sortable · rowTone · clickable">
      <TlPanel title="Должники" subtitle="тон строки: >10 дней — amber, >30 — danger" :padded="false">
        <template #actions><span class="kt-muted">выбрано: {{ selected.length }}</span></template>
        <TlTable
          v-model:selected="selected"
          v-model:sort="sort"
          :columns="cols"
          :rows="rows"
          row-key="id"
          :row-tone="tone"
          striped
          bordered
          selectable
          clickable
        >
          <template #cell-family="{ row }"><b>{{ row.family }}</b></template>
          <template #cell-debt="{ value }"><TlAmount :value="-(value as number)" tone="auto" /></template>
        </TlTable>
      </TlPanel>
    </KitDemo>
    <KitDemo title="Липкая шапка, загрузка, пусто" prop="stickyHead · maxHeight · loading · emptyText">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <TlPanel title="stickyHead, maxHeight 220px" :padded="false">
          <TlTable :columns="cols" :rows="many" row-key="id" sticky-head max-height="220px" head="tinted" density="compact" />
        </TlPanel>
        <TlPanel title="loading" :padded="false">
          <TlTable :columns="cols" :rows="[]" loading />
        </TlPanel>
        <TlPanel title="Пусто" :padded="false">
          <TlTable :columns="cols" :rows="[]" empty-text="Должников нет — все оплатили" />
        </TlPanel>
      </div>
    </KitDemo>

    <KitH code="TlListRow">Строка списка</KitH>
    <KitDemo title="Тон и полоса" prop="tone · bar">
      <div class="tl-grid tl-grid-2">
        <TlPanel title="tone" :padded="false" header="plain">
          <TlListRow v-for="t in rowTones" :key="t" :title="`tone: ${t}`" meta="Ольга П. · 05.11" :tone="t" />
        </TlPanel>
        <TlPanel title="tone + bar" :padded="false" header="plain">
          <TlListRow v-for="t in rowTones" :key="t" :title="`tone: ${t}`" meta="Ольга П. · 05.11" :tone="t" bar />
        </TlPanel>
      </div>
    </KitDemo>
    <KitDemo title="Плотность, слоты, клик, действия при наведении" prop="density · clickable · chevron · actionsOnHover · leading · trailing">
      <div class="tl-grid tl-grid-2" style="align-items: start">
        <TlPanel title="density" :padded="false" header="plain">
          <TlListRow v-for="d in TL_DENSITIES" :key="d" :title="d" meta="плотность строки" :density="d" />
        </TlPanel>
        <TlPanel title="Сотрудники" :padded="false" header="plain">
          <TlListRow title="Ольга Петренко" meta="администратор · Центр" clickable chevron>
            <template #leading><TlAvatar name="Ольга Петренко" status="green" /></template>
          </TlListRow>
          <TlListRow title="Ирина Коваль" meta="преподаватель · 3 группы" clickable actions-on-hover>
            <template #leading><TlAvatar name="Ирина Коваль" color="auto" /></template>
            <template #trailing>
              <TlIconButton icon="mdi-pencil-outline" label="Изменить" size="sm" variant="ghost" />
              <TlIconButton icon="mdi-delete-outline" label="Удалить" size="sm" variant="ghost" color="red" />
            </template>
          </TlListRow>
          <TlListRow title="Андрей Мельник" meta="в отпуске до 20.11" :divider="false">
            <template #leading><TlAvatar name="Андрей Мельник" status="muted" /></template>
            <template #trailing><TlBadge color="blue" size="sm">Отпуск</TlBadge></template>
          </TlListRow>
        </TlPanel>
      </div>
    </KitDemo>

    <KitH code="TlKv">Ключ — значение</KitH>
    <KitDemo title="Раскладка" prop="layout · align · density · divider" bg="white">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <div>
          <TlKv label="layout: row" value="Ольга Петренко" />
          <TlKv label="Телефон" value="+380 67 123 45 67" mono />
          <TlKv label="Филиал" value="Центр" />
        </div>
        <div>
          <TlKv label="layout: stack" value="Ольга Петренко" layout="stack" />
          <TlKv label="Телефон" value="+380 67 123 45 67" layout="stack" mono />
          <TlKv label="Филиал" value="Центр" layout="stack" :divider="false" />
        </div>
        <div>
          <TlKv label="layout: split" value="Ольга Петренко" layout="split" />
          <TlKv label="align: left" value="Центр" align="left" />
          <TlKv label="compact" value="Центр" density="compact" />
        </div>
      </div>
    </KitDemo>
    <KitDemo title="Скрытое, копирование, моно" prop="masked · copyable · mono · @reveal" bg="white">
      <div style="max-width: 480px">
        <TlKv label="ИНН" value="3124•••••" masked mono />
        <TlKv label="IBAN" value="UA21 3223 1300 0002 6007 2335 6600 1" mono copyable />
        <TlKv label="Ставка" masked />
        <TlKv label="Документ" mono copyable value="ПР-000231" :divider="false" />
      </div>
      <p class="kt-muted" style="margin: 10px 0 0">
        masked показывает «•••» и событие reveal — само значение отдаёт сервер после проверки прав и записи в аудит.
      </p>
    </KitDemo>
  </div>
</template>

<style scoped>
.kt-muted {
  font-size: 13px;
  color: var(--tl-ink-3);
}
</style>
