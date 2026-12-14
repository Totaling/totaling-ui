<script setup lang="ts">
// ДЕМО: «Журналы» на компонентах Tl* с придуманными данными.
// Только для визуального ознакомления: к API не обращается, ничего не сохраняет.
// Набросок будущих блоков страницы. Настоящие экраны — в totaling-manager-next:
// pages/journals/* и components/JournalGrid.vue.
import type { TlColumn, TlOption } from '@totaling/ui/types'
import type { TlColor } from '@totaling/ui/types'

definePageMeta({ layout: 'demo' })
useHead({ title: 'Журналы — демо' })

const view = ref<'list' | 'grid'>('list')
const viewItems: TlOption<'list' | 'grid'>[] = [
  { value: 'list', label: 'Список журналов', icon: 'mdi-format-list-bulleted' },
  { value: 'grid', label: 'Журнал группы', icon: 'mdi-table-account' },
]

// ═══ Список журналов ═══════════════════════════════════════════════════════════
const kind = ref<'groups' | 'splits' | 'individuals'>('groups')
const kindItems: TlOption<'groups' | 'splits' | 'individuals'>[] = [
  { value: 'groups', label: 'Групп', icon: 'mdi-account-group' },
  { value: 'splits', label: 'Сплит', icon: 'mdi-account-multiple' },
  { value: 'individuals', label: 'Индивидуальные', icon: 'mdi-account' },
]

interface JRow {
  id: number
  office: string
  name: string
  schedule: string
  teacher: string
  cabinet: string
  discipline: string
  years: string
  learners: number
  status: 'active' | 'recruiting' | 'closed'
}
const journals: JRow[] = [
  { id: 1, office: 'Urban School', name: 'BS1-A', schedule: 'Пн, Ср · 16:00', teacher: 'Коваленко Ирина', cabinet: 'London', discipline: 'Английский, дети', years: '2026–2027', learners: 7, status: 'active' },
  { id: 2, office: 'Urban School', name: 'BS2-B', schedule: 'Вт, Чт · 17:30', teacher: 'Мельник Олег', cabinet: 'Oxford', discipline: 'Английский, дети', years: '2026–2027', learners: 9, status: 'active' },
  { id: 3, office: 'Pro School', name: 'LO-Starter-1', schedule: 'Пн, Ср · 10:00', teacher: 'Бондаренко Анна', cabinet: 'Sunny', discipline: 'Английский, малыши', years: '2026–2027', learners: 6, status: 'active' },
  { id: 4, office: 'White School', name: 'PT-B1-A', schedule: 'Вт, Пт · 18:00', teacher: 'Шевчук Дмитрий', cabinet: 'Cambridge', discipline: 'Английский, подростки', years: '2026–2027', learners: 10, status: 'active' },
  { id: 5, office: 'Sugar School', name: 'PT-B2-A', schedule: 'Ср, Сб · 12:00', teacher: 'Ткаченко Мария', cabinet: 'Big Ben', discipline: 'Английский, подростки', years: '2026–2027', learners: 8, status: 'recruiting' },
  { id: 6, office: 'Urban School', name: 'KET-Prep', schedule: 'Сб · 10:00', teacher: 'Коваленко Ирина', cabinet: 'London', discipline: 'Подготовка к экзаменам', years: '2026–2027', learners: 5, status: 'active' },
  { id: 7, office: 'Pro School', name: 'DE-A1-1', schedule: 'Пн, Чт · 19:00', teacher: 'Кравец Юлия', cabinet: 'Berlin', discipline: 'Немецкий, взрослые', years: '2026–2027', learners: 6, status: 'active' },
  { id: 8, office: 'White School', name: 'BS1-C', schedule: 'Вт, Чт · 16:00', teacher: 'Шевчук Дмитрий', cabinet: 'Cambridge', discipline: 'Английский, дети', years: '2025–2026', learners: 8, status: 'closed' },
]
const STATUS: Record<JRow['status'], { label: string; color: TlColor }> = {
  active: { label: 'Учится', color: 'green' },
  recruiting: { label: 'Набор', color: 'blue' },
  closed: { label: 'Закрыта', color: 'neutral' },
}

const q = ref('')
const statusFilter = ref<string>('active')
const yearFilter = ref<string>('2026–2027')
const statusItems: TlOption<string>[] = [
  { value: '', label: 'Все статусы' },
  { value: 'active', label: 'Учится' },
  { value: 'recruiting', label: 'Набор' },
  { value: 'closed', label: 'Закрыта' },
]
const yearItems: TlOption<string>[] = [
  { value: '', label: 'Все годы' },
  { value: '2026–2027', label: '2026–2027' },
  { value: '2025–2026', label: '2025–2026' },
]
const listRows = computed(() =>
  journals.filter(
    (j) =>
      (!q.value || j.name.toLowerCase().includes(q.value.toLowerCase())) &&
      (!statusFilter.value || j.status === statusFilter.value) &&
      (!yearFilter.value || j.years === yearFilter.value),
  ),
)
const listCols: TlColumn[] = [
  { key: 'office', title: 'Филиал', nowrap: true },
  { key: 'name', title: 'Название', nowrap: true },
  { key: 'schedule', title: 'Расписание', nowrap: true },
  { key: 'status', title: 'Статус', nowrap: true },
  { key: 'teacher', title: 'Педагог', optional: true },
  { key: 'cabinet', title: 'Кабинет', optional: true },
  { key: 'discipline', title: 'Дисциплина', optional: true },
  { key: 'years', title: 'Годы', nowrap: true, mono: true },
  { key: 'learners', title: 'Учеников', align: 'right', mono: true, nowrap: true },
  { key: 'actions', title: '', align: 'right', nowrap: true, width: '1%' },
]

// ═══ Журнал группы ════════════════════════════════════════════════════════════
type LessonStatus = 'waiting' | 'done' | 'canceled'
type Att = 'online' | 'offline' | 'absent' | 'not-specified'

interface Lesson {
  id: number
  day: number
  wd: string
  time: string
  status: LessonStatus
  additional?: boolean
  title?: string
  report?: string
  task?: string
}
// Ноябрь 2026, сегодня — 12-е: до 11-го уроки прошли, дальше — ожидаются.
const lessons = ref<Lesson[]>([
  { id: 1, day: 2, wd: 'пн', time: '16:00–17:20', status: 'done', title: 'Unit 3. My family', report: 'Student’s Book p. 30–31', task: 'Workbook p. 24, ex. 1–3' },
  { id: 2, day: 4, wd: 'ср', time: '16:00–17:20', status: 'canceled', title: '', report: '', task: '' },
  { id: 3, day: 7, wd: 'сб', time: '11:00–12:20', status: 'done', additional: true, title: 'Отработка: Unit 3', report: 'Повторение лексики', task: 'Выучить слова Unit 3' },
  { id: 4, day: 9, wd: 'пн', time: '16:00–17:20', status: 'done', title: 'Unit 3. Have got', report: 'Student’s Book p. 32', task: 'Workbook p. 25' },
  { id: 5, day: 11, wd: 'ср', time: '16:00–17:20', status: 'done', title: 'Unit 3. Song & story', report: 'Student’s Book p. 33–34', task: 'Нарисовать своё генеалогическое дерево' },
  { id: 6, day: 16, wd: 'пн', time: '16:00–17:20', status: 'waiting' },
  { id: 7, day: 18, wd: 'ср', time: '16:00–17:20', status: 'waiting' },
  { id: 8, day: 23, wd: 'пн', time: '16:00–17:20', status: 'waiting' },
  { id: 9, day: 25, wd: 'ср', time: '16:00–17:20', status: 'waiting' },
  { id: 10, day: 30, wd: 'пн', time: '16:00–17:20', status: 'waiting' },
])
const isPast = (l: Lesson) => l.day <= 11

interface Student {
  id: number
  fio: string
  gone?: boolean
  pay?: { title: string; color: TlColor; hint: string }
  att: Record<number, Att>
  answers?: Record<number, 'done' | 'progress'>
}
const A = (s: string): Record<number, Att> => {
  const map: Record<string, Att> = { o: 'offline', n: 'online', a: 'absent', '-': 'not-specified' }
  return Object.fromEntries([...s].map((c, i) => [i + 1, map[c] ?? 'not-specified']))
}
const students = ref<Student[]>([
  { id: 1, fio: 'Андриенко Соня', att: A('o-oooo----'), answers: { 1: 'done', 4: 'done', 5: 'progress' } },
  { id: 2, fio: 'Бойко Максим', att: A('o-onoa----'), answers: { 1: 'done', 4: 'done' }, pay: { title: 'Льготные дни', color: 'amber', hint: 'Долг 2 160 ₴, недопуск с 4-го' } },
  { id: 3, fio: 'Гончаренко Ева', att: A('a-oooo----'), answers: { 4: 'done', 5: 'done' } },
  { id: 4, fio: 'Данилюк Артём', att: A('o-aaoo----'), pay: { title: 'Не допущен', color: 'red', hint: 'Долг 4 320 ₴' } },
  { id: 5, fio: 'Литвиненко Мила', att: A('n-nnno----'), answers: { 1: 'done', 5: 'progress' }, pay: { title: 'Отсрочка', color: 'blue', hint: 'Отсрочка до 20.11.2026, долг 2 160 ₴' } },
  { id: 6, fio: 'Савченко Тимур', att: A('o-oo-o----') },
  { id: 7, fio: 'Яковенко Лиза', gone: true, att: A('o-a-------') },
])

const LESSON_STATUS: Record<LessonStatus, { icon: string; color: TlColor; name: string }> = {
  waiting: { icon: 'mdi-alarm', color: 'brand', name: 'Ожидается' },
  done: { icon: 'mdi-check-bold', color: 'green', name: 'Проведён' },
  canceled: { icon: 'mdi-close-thick', color: 'red', name: 'Отменён' },
}
const ATT: Record<Att, { icon: string; cls: string; name: string }> = {
  online: { icon: 'mdi-account-voice', cls: 'j-att--blue', name: 'Онлайн' },
  offline: { icon: 'mdi-account', cls: 'j-att--green', name: 'Был на занятии' },
  absent: { icon: 'mdi-account-off', cls: 'j-att--red', name: 'Отсутствовал' },
  'not-specified': { icon: 'mdi-minus', cls: 'j-att--muted', name: 'Не отмечено' },
}

function cycleStatus(l: Lesson) {
  const keys: LessonStatus[] = ['waiting', 'done', 'canceled']
  l.status = keys[(keys.indexOf(l.status) + 1) % 3]!
}
const hasContent = (l: Lesson) => !!(l.title || l.report || l.task)
const blocked = computed(() => students.value.filter((s) => s.pay?.color === 'red'))

// Попап отметки посещения
const pop = ref<{ s: Student; l: Lesson; style: Record<string, string> } | null>(null)
function openPop(s: Student, l: Lesson, e: MouseEvent) {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  pop.value = { s, l, style: { top: `${r.bottom + 4}px`, left: `${r.left + r.width / 2}px` } }
}
function setAtt(a: Att) {
  if (pop.value) pop.value.s.att[pop.value.l.id] = a
  pop.value = null
}
function onDocClick(e: MouseEvent) {
  const t = e.target as HTMLElement
  if (!t.closest('.j-pop') && !t.closest('.j-att')) pop.value = null
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

// Причина пропуска
const reasonFor = ref<{ s: Student; l: Lesson } | null>(null)
const reasons = [
  { id: 1, name: 'Болезнь', excused: true, doc: true },
  { id: 2, name: 'Семейные обстоятельства', excused: true, doc: false },
  { id: 3, name: 'Олимпиада, соревнования', excused: true, doc: true },
  { id: 4, name: 'Без предупреждения', excused: false, doc: false },
]
function askReason() {
  if (!pop.value) return
  reasonFor.value = { s: pop.value.s, l: pop.value.l }
  pop.value = null
}
function pickReason() {
  if (reasonFor.value) reasonFor.value.s.att[reasonFor.value.l.id] = 'absent'
  reasonFor.value = null
}

// Окно урока
const lessonOpen = ref<Lesson | null>(null)

const summaryCols: TlColumn[] = [
  { key: 'date', title: 'Дата', nowrap: true, width: '1%' },
  { key: 'title', title: 'Название урока' },
  { key: 'report', title: 'Материал' },
  { key: 'task', title: 'Домашнее задание' },
]
const summaryRows = computed(() => lessons.value.map((l) => ({ ...l, date: `${String(l.day).padStart(2, '0')}.11, ${l.wd}` })))
</script>

<template>
  <div class="tl-root j">
    <TlNotice color="amber" title="Демо-страница" size="sm">
      Придуманные данные для визуального ознакомления. Ничего не сохраняется, к серверу запросов нет.
      Отметки, статусы уроков и фильтры работают только на этой странице.
    </TlNotice>

    <TlSegmented v-model="view" :items="viewItems" variant="track" :block="false" size="sm" />

    <!-- ═══ Список журналов ═══ -->
    <template v-if="view === 'list'">
      <TlPageHeader title="Журналы" icon="mdi-notebook" subtitle="Посещаемость, уроки и домашние задания">
        <template #below>
          <TlTabs v-model="kind" :items="kindItems" variant="underline" />
        </template>
      </TlPageHeader>

      <TlPanel :title="kindItems.find((k) => k.value === kind)?.label + ' — журналы'" icon="mdi-notebook-outline">
        <template #counters><TlCounter label="найдено" :value="listRows.length" size="sm" /></template>

        <div class="j-filters">
          <TlInput v-model="q" class="j-search" prefix-icon="mdi-magnify" placeholder="Поиск по названию группы" size="md" clearable />
          <TlSelect v-model="statusFilter" :items="statusItems" compact />
          <TlSelect v-model="yearFilter" :items="yearItems" compact />
        </div>

        <TlTable :columns="listCols" :rows="listRows" row-key="id" clickable empty-text="Журналы не найдены" @row-click="view = 'grid'">
          <template #cell-office="{ row }"><TlTag size="sm">{{ row.office }}</TlTag></template>
          <template #cell-name="{ row }"><span class="j-strong">{{ row.name }}</span></template>
          <template #cell-actions>
            <div class="j-row-acts" @click.stop @keydown.stop>
              <TlButton size="xs" icon="mdi-cash-multiple">Журнал оплат</TlButton>
              <TlButton size="xs" icon="mdi-account-group-outline">Карточка группы</TlButton>
            </div>
          </template>
          <template #cell-status="{ row }">
            <TlStatus :color="STATUS[row.status].color" size="sm">{{ STATUS[row.status].label }}</TlStatus>
          </template>
          <template #cell-teacher="{ row }">
            <div class="j-person"><TlAvatar :name="row.teacher" size="xs" color="auto" />{{ row.teacher }}</div>
          </template>
        </TlTable>
      </TlPanel>
    </template>

    <!-- ═══ Журнал группы ═══ -->
    <template v-else>
      <TlPageHeader title="Журнал «BS1-A»" icon="mdi-table-account">
        <template #meta>
          <span>Английский, дети</span> · <span>Urban School</span> · <span>Коваленко Ирина</span> ·
          <span>учебник <b>Bright Steps 1</b></span>
        </template>
        <template #actions>
          <TlButton icon="mdi-arrow-left" variant="ghost" @click="view = 'list'">Назад</TlButton>
          <TlButton icon="mdi-account-group-outline">Карточка группы</TlButton>
        </template>
      </TlPageHeader>

      <TlNotice v-if="blocked.length" color="red" size="sm">
        Не допущены по оплате: <b>{{ blocked.map((s) => s.fio).join(', ') }}</b>.
        Занятия всё равно зачитываются и оплачиваются при погашении — решение о допуске принимает администратор.
      </TlNotice>

      <TlPanel icon="mdi-calendar-month-outline" title="Ноябрь 2026">
        <template #counters>
          <TlCounter label="уроков" :value="lessons.length" size="sm" />
          <TlCounter label="учеников" :value="students.filter((s) => !s.gone).length" size="sm" />
        </template>
        <template #actions>
          <TlIconButton icon="mdi-chevron-left" label="Предыдущий месяц" size="sm" />
          <TlIconButton icon="mdi-chevron-right" label="Следующий месяц" size="sm" />
        </template>

        <div class="j-wrap">
          <table class="j-grid">
            <thead>
              <tr>
                <th class="j-corner">Ученик</th>
                <th v-for="l in lessons" :key="l.id" class="j-head" :class="{ 'j-head--add': l.additional, 'j-head--today': l.day === 11 }">
                  <div class="j-date tl-num">{{ String(l.day).padStart(2, '0') }}.11</div>
                  <div class="j-wd">{{ l.wd }} · {{ l.time.split('–')[0] }}</div>
                  <TlButton
                    size="xs"
                    block
                    :variant="hasContent(l) ? 'soft' : 'outline'"
                    :color="hasContent(l) ? 'green' : 'neutral'"
                    @click="lessonOpen = l"
                  >
                    Урок
                  </TlButton>
                  <TlTooltip :text="LESSON_STATUS[l.status].name + ' · нажмите, чтобы сменить'">
                    <button type="button" class="j-lstatus" :class="`tl-c-${LESSON_STATUS[l.status].color}`" @click="cycleStatus(l)">
                      <TlIcon :icon="LESSON_STATUS[l.status].icon" size="16" />
                    </button>
                  </TlTooltip>
                  <TlTag v-if="l.additional" size="xs" color="amber">доп.</TlTag>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(s, si) in students" :key="s.id" :class="{ 'j-gone': s.gone }">
                <td class="j-student">
                  <div class="j-person">
                    <span class="j-num tl-num">{{ si + 1 }}</span>
                    <TlAvatar :name="s.fio" size="xs" color="auto" />
                    <a href="#" class="j-link" @click.prevent>{{ s.fio }}</a>
                  </div>
                  <div v-if="s.pay || s.gone" class="j-badges">
                    <TlTooltip v-if="s.pay" :text="s.pay.hint">
                      <TlBadge size="xs" :color="s.pay.color" dot>{{ s.pay.title }}</TlBadge>
                    </TlTooltip>
                    <TlBadge v-if="s.gone" size="xs" color="neutral">выбыла</TlBadge>
                  </div>
                </td>
                <td v-for="l in lessons" :key="l.id" class="j-cell" :class="{ 'j-cell--future': !isPast(l), 'j-cell--canceled': l.status === 'canceled' }">
                  <template v-if="isPast(l) && l.status !== 'canceled' && !(s.gone && l.day > 4)">
                    <button
                      type="button"
                      class="j-att"
                      :class="ATT[s.att[l.id] ?? 'not-specified'].cls"
                      :title="ATT[s.att[l.id] ?? 'not-specified'].name"
                      @click.stop="openPop(s, l, $event)"
                    >
                      <TlIcon :icon="ATT[s.att[l.id] ?? 'not-specified'].icon" size="18" />
                    </button>
                    <TlTooltip v-if="s.answers?.[l.id]" :text="s.answers[l.id] === 'done' ? 'Ответы проверены' : 'Ответы в работе'">
                      <span class="j-answer" :class="s.answers[l.id] === 'done' ? 'j-att--green' : 'j-att--blue'">
                        <TlIcon :icon="s.answers[l.id] === 'done' ? 'mdi-file-document-check-outline' : 'mdi-file-document-edit-outline'" size="16" />
                      </span>
                    </TlTooltip>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <template #footer>
          <div class="j-legend">
            <span v-for="(a, k) in ATT" :key="k" class="j-legend__it"><TlIcon :icon="a.icon" size="16" :class="a.cls" />{{ a.name }}</span>
            <span class="j-legend__it"><span class="j-swatch j-swatch--add" />дополнительный урок</span>
            <span class="j-legend__it"><span class="j-swatch j-swatch--gone" />выбыл из группы</span>
          </div>
        </template>
      </TlPanel>

      <TlPanel title="Уроки месяца" icon="mdi-book-open-page-variant-outline">
        <TlTable :columns="summaryCols" :rows="summaryRows" row-key="id" density="compact" head="upper">
          <template #cell-title="{ row }">
            <span v-if="row.title">{{ row.title }}</span>
            <span v-else class="j-dim">—</span>
          </template>
          <template #cell-report="{ row }"><span :class="{ 'j-dim': !row.report }">{{ row.report || '—' }}</span></template>
          <template #cell-task="{ row }"><span :class="{ 'j-dim': !row.task }">{{ row.task || '—' }}</span></template>
        </TlTable>
      </TlPanel>
    </template>

    <!-- Попап отметки -->
    <div v-if="pop" class="j-pop" :style="pop.style">
      <div class="j-pop__title">{{ pop.s.fio }} · {{ String(pop.l.day).padStart(2, '0') }}.11</div>
      <div class="j-pop__row">
        <button type="button" class="j-pop__btn j-att--blue" @click="setAtt('online')"><TlIcon icon="mdi-account-voice" />Онлайн</button>
        <button type="button" class="j-pop__btn j-att--green" @click="setAtt('offline')"><TlIcon icon="mdi-account" />Был</button>
        <button type="button" class="j-pop__btn j-att--red" @click="askReason"><TlIcon icon="mdi-account-off" />Не был</button>
        <button type="button" class="j-pop__btn j-att--muted" @click="setAtt('not-specified')"><TlIcon icon="mdi-minus" />Сбросить</button>
      </div>
    </div>

    <!-- Причина пропуска -->
    <TlModal :model-value="!!reasonFor" title="Причина пропуска" size="sm" icon="mdi-account-off" @update:model-value="reasonFor = null">
      <p class="j-dim j-mb">
        Уважительный пропуск идёт в цепочку и может дать компенсацию, неуважительный — цепочку рвёт.
      </p>
      <TlListRow
        v-for="r in reasons"
        :key="r.id"
        :title="r.name"
        :meta="r.excused ? (r.doc ? 'уважительная, нужна справка' : 'уважительная') : 'неуважительная'"
        clickable
        @click="pickReason"
      >
        <template #leading>
          <TlIcon :icon="r.excused ? 'mdi-check-circle-outline' : 'mdi-close-circle-outline'" :class="r.excused ? 'j-att--green' : 'j-att--muted'" />
        </template>
      </TlListRow>
      <TlListRow title="Без причины" meta="проставят позже" clickable :divider="false" @click="pickReason">
        <template #leading><TlIcon icon="mdi-help-circle-outline" class="j-att--muted" /></template>
      </TlListRow>
      <template #footer>
        <TlButton @click="reasonFor = null">Отмена</TlButton>
      </template>
    </TlModal>

    <!-- Урок -->
    <TlModal :model-value="!!lessonOpen" :title="lessonOpen ? `Урок ${String(lessonOpen.day).padStart(2, '0')}.11 · ${lessonOpen.time}` : ''" size="md" icon="mdi-book-open-variant" @update:model-value="lessonOpen = null">
      <template v-if="lessonOpen">
        <div class="j-mb">
          <TlBadge :color="LESSON_STATUS[lessonOpen.status].color" dot>{{ LESSON_STATUS[lessonOpen.status].name }}</TlBadge>
        </div>
        <div class="tl-form-grid">
          <TlInput :model-value="lessonOpen.title ?? ''" label="Название урока" class="tl-span-all" size="md" />
          <TlTextarea :model-value="lessonOpen.report ?? ''" label="Материал" :rows="2" />
          <TlTextarea :model-value="lessonOpen.task ?? ''" label="Домашнее задание" :rows="2" />
          <TlInput model-value="" label="Ссылка на онлайн-встречу" placeholder="https://" class="tl-span-all" size="md" />
        </div>
      </template>
      <template #footer>
        <TlButton @click="lessonOpen = null">Закрыть</TlButton>
        <TlButton color="brand" variant="solid" @click="lessonOpen = null">Сохранить</TlButton>
      </template>
    </TlModal>
  </div>
</template>

<style scoped>
.j {
  display: flex;
  flex-direction: column;
  gap: var(--tl-gap);
}

.j-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--tl-line);
}

.j-search {
  flex: 1 1 280px;
  max-width: 360px;
}

.j-row-acts {
  display: flex;
  gap: 6px;
  justify-content: flex-end;
}

.j-strong {
  font-weight: 600;
}

.j-person {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.j-dim {
  color: var(--tl-ink-3);
}

.j-mb {
  margin: 0 0 14px;
}

/* ── сетка журнала ── */
.j-wrap {
  overflow-x: auto;
}

.j-grid {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  font-size: 14px;
}

.j-grid th,
.j-grid td {
  border-bottom: 1px solid var(--tl-line);
  border-right: 1px solid var(--tl-line);
  padding: 8px;
}

.j-corner,
.j-student {
  position: sticky;
  left: 0;
  z-index: 1;
  background: var(--tl-card);
  text-align: left;
  min-width: 250px;
}

.j-corner {
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--tl-ink-3);
  vertical-align: bottom;
  background: var(--tl-head);
}

.j-head {
  min-width: 92px;
  text-align: center;
  vertical-align: top;
  background: var(--tl-head);
  font-weight: 400;
}

.j-head--add {
  background: var(--tl-amber-bg);
}

.j-head--today {
  box-shadow: inset 0 -3px 0 var(--tl-brand);
}

.j-date {
  font-weight: 700;
  font-size: 15px;
  color: var(--tl-ink);
}

.j-wd {
  font-size: 12px;
  color: var(--tl-ink-3);
  margin-bottom: 6px;
}

.j-lstatus {
  margin-top: 6px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--c-soft);
  color: var(--c-ink, var(--c-solid));
  display: inline-grid;
  place-items: center;
}

.j-num {
  color: var(--tl-ink-3);
  width: 18px;
  text-align: right;
}

.j-link {
  color: var(--tl-ink);
  text-decoration: none;
  font-weight: 500;
}

.j-link:hover {
  color: var(--tl-brand);
  text-decoration: underline;
}

.j-badges {
  margin: 4px 0 0 26px;
  display: flex;
  gap: 6px;
}

.j-cell {
  text-align: center;
  white-space: nowrap;
}

.j-cell--future {
  background: repeating-linear-gradient(135deg, transparent 0 6px, var(--tl-soft) 6px 7px);
}

.j-cell--canceled {
  background: var(--tl-red-bg);
}

.j-gone td {
  background: color-mix(in srgb, var(--tl-red-bg) 60%, transparent);
}

.j-gone .j-student {
  background: var(--tl-red-bg);
}

.j-gone .j-link {
  color: var(--tl-ink-3);
  text-decoration: line-through;
}

.j-att {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: inline-grid;
  place-items: center;
  transition: background 0.15s;
}

.j-att:hover {
  background: var(--tl-soft);
}

.j-answer {
  display: inline-grid;
  place-items: center;
  margin-left: 2px;
  vertical-align: middle;
}

.j-att--green {
  color: var(--tl-green);
}

.j-att--blue {
  color: var(--tl-blue);
}

.j-att--red {
  color: var(--tl-red);
}

.j-att--muted {
  color: var(--tl-ink-3);
}

.j-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  font-size: 13px;
  color: var(--tl-ink-2);
}

.j-legend__it {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.j-swatch {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  border: 1px solid var(--tl-line);
}

.j-swatch--add {
  background: var(--tl-amber-bg);
}

.j-swatch--gone {
  background: var(--tl-red-bg);
}

/* ── попап отметки ── */
.j-pop {
  position: fixed;
  transform: translateX(-50%);
  z-index: 30;
  background: var(--tl-card);
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r-md);
  box-shadow: var(--tl-sh-pop);
  padding: 10px;
}

.j-pop__title {
  font-size: 12px;
  color: var(--tl-ink-3);
  margin-bottom: 8px;
  white-space: nowrap;
}

.j-pop__row {
  display: flex;
  gap: 6px;
}

.j-pop__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  padding: 6px 8px;
  border-radius: 8px;
  min-width: 64px;
}

.j-pop__btn:hover {
  background: var(--tl-soft);
}
</style>
