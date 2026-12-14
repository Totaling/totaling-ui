<script setup lang="ts">
import type { TlMenuItem, TlOption } from '@totaling/ui/types'

type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full'
type ModalPlacement = 'center' | 'top' | 'right' | 'left'
type ModalHeader = 'plain' | 'tinted' | 'color' | 'none'

const modal = reactive({
  open: false,
  persistent: false,
  size: 'sm' as ModalSize,
  placement: 'center' as ModalPlacement,
  header: 'plain' as ModalHeader,
  footer: 'tinted' as 'tinted' | 'plain',
  color: 'brand' as 'brand' | 'green' | 'red' | 'blue' | 'dark',
})
function show(p: Partial<typeof modal>) {
  Object.assign(modal, { size: 'sm', placement: 'center', header: 'plain', footer: 'tinted', color: 'brand', persistent: false }, p, { open: true })
}

// Поля внутри окна: списки рендерятся порталом поверх окна и не обрезаются.
const purposes: TlOption<number>[] = [
  { value: 1, label: 'Обучение · ноябрь' },
  { value: 2, label: 'Учебник', description: 'Starter 2, рабочая тетрадь' },
  { value: 3, label: 'Пробное занятие' },
]
const purpose = ref<number | null>(1)
const family = ref<number | null>(null)
const families: TlOption<number>[] = [
  { value: 1, label: 'Коваленко Маша', description: '+380 67 111 22 33' },
  { value: 2, label: 'Коваль Артём', description: '+380 50 222 33 44' },
  { value: 3, label: 'Ковтун Ева', description: '+380 63 333 44 55' },
  { value: 4, label: 'Мельник Даня', description: '+380 97 444 55 66' },
]

const sizes: ModalSize[] = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'full']
const placements: ModalPlacement[] = ['center', 'top', 'right', 'left']
const headers: ModalHeader[] = ['plain', 'tinted', 'color', 'none']

const confirm = reactive({ open: false, kind: 'danger' as 'danger' | 'brand' | 'amber' | 'text' | 'stretch' })
const loading = ref(false)
function onConfirm() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    confirm.open = false
  }, 900)
}

const years: TlOption<string>[] = [
  { value: '', label: 'Все годы' },
  { value: '2026', label: '2026/27' },
  { value: '2025', label: '2025/26' },
  { value: '2024', label: '2024/25', disabled: true },
]
const year = ref('')
const statuses: TlOption<string>[] = [
  { value: 'active', label: 'Активные', description: 'идут занятия' },
  { value: 'paused', label: 'На паузе', description: 'каникулы, болезнь' },
  { value: 'closed', label: 'Закрытые', description: 'группа расформирована' },
]
const status = ref<string[]>(['active'])
const teachers: TlOption<number>[] = [
  'Коваленко Ирина', 'Бондаренко Олег', 'Шевченко Анна', 'Мельник Дарья', 'Ткаченко Максим',
  'Кравченко Юлия', 'Олейник Сергей', 'Лысенко Мария', 'Руденко Андрей', 'Савченко Елена',
].map((label, i) => ({ value: i + 1, label, description: i % 3 ? 'английский' : 'немецкий' }))
const teacher = ref<number | null>(null)
const teacherMany = ref<number[]>([3, 7])
const docTypes: TlOption<number>[] = [
  { value: 1, label: 'Приход' },
  { value: 2, label: 'Расход' },
  { value: 3, label: 'Перемещение' },
  { value: 4, label: 'Возврат поставщику' },
]
const docType = ref<number | null>(null)

const filter = reactive({ open: false, office: 1 as number | null, debt: true })
const toast = useTlToast()

const last = ref('—')
const items: TlMenuItem[] = [
  { label: 'Изменить', icon: 'mdi-pencil-outline', hint: 'E', onClick: () => (last.value = 'Изменить') },
  { label: 'Печать чека', icon: 'mdi-printer-outline', hint: 'Ctrl+P', onClick: () => (last.value = 'Печать') },
  { label: 'Копировать номер', icon: 'mdi-content-copy', onClick: () => (last.value = 'Копировать') },
  { divider: true, label: '' },
  { label: 'Недоступно', icon: 'mdi-lock-outline', disabled: true },
  { label: 'Аннулировать', icon: 'mdi-close-circle-outline', danger: true, onClick: () => (last.value = 'Аннулировать') },
]
</script>

<template>
  <div>
    <KitH code="TlModal">Окно</KitH>
    <KitDemo title="Размер" prop="size" note="xs 400 · sm 520 · md 640 · lg 760 · xl 860 · xxl 1080 · full" bg="white">
      <div class="tl-row">
        <TlButton v-for="s in sizes" :key="s" size="sm" @click="show({ size: s })">{{ s }}</TlButton>
      </div>
    </KitDemo>
    <KitDemo title="Положение" prop="placement" note="right/left — боковая панель на всю высоту: xs 360 · sm 440 · md 560 · lg и шире 720" bg="white">
      <div class="tl-row">
        <TlButton v-for="p in placements" :key="p" size="sm" @click="show({ placement: p, size: p === 'right' || p === 'left' ? 'md' : 'sm' })">
          {{ p }}
        </TlButton>
      </div>
    </KitDemo>
    <KitDemo title="Шапка и подвал" prop="header · footer · color · icon" bg="white">
      <div class="tl-row">
        <TlButton v-for="h in headers" :key="h" size="sm" @click="show({ header: h })">header: {{ h }}</TlButton>
        <TlButton size="sm" @click="show({ header: 'color', color: 'green' })">color · green</TlButton>
        <TlButton size="sm" @click="show({ header: 'color', color: 'dark' })">color · dark</TlButton>
        <TlButton size="sm" @click="show({ footer: 'plain' })">footer: plain</TlButton>
      </div>
    </KitDemo>
    <KitDemo
      title="Поведение"
      prop="persistent · Esc · клик мимо"
      note="Esc и клик по подложке закрывают окно; persistent — окно вздрагивает и остаётся. Фокус — внутри окна, после закрытия возвращается на кнопку. Списки полей не обрезаются окном"
      bg="white"
    >
      <div class="tl-row">
        <TlButton size="sm" @click="show({})">обычное</TlButton>
        <TlButton size="sm" @click="show({ persistent: true })">persistent</TlButton>
      </div>
    </KitDemo>

    <TlModal
      v-model="modal.open"
      title="Новый платёж"
      :size="modal.size"
      :placement="modal.placement"
      :header="modal.header"
      :footer="modal.footer"
      :color="modal.color"
      :persistent="modal.persistent"
      icon="mdi-cash-plus"
    >
      <template #badge><TlBadge color="brand" size="sm">{{ modal.size }} · {{ modal.placement }}</TlBadge></template>
      <template #sub>Семья Коваленко · Маша, 8 лет</template>
      <div class="tl-stack" style="gap: 12px">
        <TlInput label="Сумма" type="number" suffix="₴" model-value="2400" mono />
        <TlAutocomplete v-model="family" label="Семья" :items="families" placeholder="Начните вводить фамилию" clearable />
        <TlSelect v-model="purpose" label="Назначение" :items="purposes" />
        <TlReceipt :rows="[{ label: 'Обучение', value: 2400 }, { label: 'Скидка', value: 240, negative: true }]" :total="2160" />
      </div>
      <template #footer-left><TlButton variant="ghost" icon="mdi-printer-outline">Печать</TlButton></template>
      <template #footer>
        <TlButton @click="modal.open = false">Отмена</TlButton>
        <TlButton :color="modal.color" variant="solid" @click="modal.open = false">Провести</TlButton>
      </template>
    </TlModal>

    <KitH code="TlConfirm">Подтверждение</KitH>
    <KitDemo title="Варианты" prop="danger · color · requireText · align · loading" bg="white">
      <div class="tl-row">
        <TlButton color="red" variant="soft" icon="mdi-delete-outline" @click="Object.assign(confirm, { open: true, kind: 'danger' })">
          Удалить (danger)
        </TlButton>
        <TlButton color="brand" variant="soft" @click="Object.assign(confirm, { open: true, kind: 'brand' })">Провести (brand)</TlButton>
        <TlButton color="amber" variant="soft" @click="Object.assign(confirm, { open: true, kind: 'amber' })">Предупреждение</TlButton>
        <TlButton color="red" variant="outline" @click="Object.assign(confirm, { open: true, kind: 'text' })">С вводом слова</TlButton>
        <TlButton @click="Object.assign(confirm, { open: true, kind: 'stretch' })">Кнопки во всю ширину</TlButton>
      </div>
    </KitDemo>
    <TlConfirm
      v-model="confirm.open"
      :title="confirm.kind === 'text' ? 'Аннулировать документ ПР-000231?' : confirm.kind === 'amber' ? 'Закрыть смену с расхождением?' : confirm.kind === 'brand' ? 'Провести платёж?' : 'Удалить запись?'"
      :text="confirm.kind === 'amber' ? 'В кассе на 350 ₴ меньше, чем по документам.' : 'Действие попадёт в журнал изменений.'"
      :danger="confirm.kind === 'danger' || confirm.kind === 'text'"
      :color="confirm.kind === 'amber' ? 'amber' : confirm.kind === 'brand' || confirm.kind === 'stretch' ? 'brand' : undefined"
      :icon="confirm.kind === 'amber' ? 'mdi-alert-outline' : undefined"
      :require-text="confirm.kind === 'text' ? 'АННУЛИРОВАТЬ' : undefined"
      :align="confirm.kind === 'stretch' ? 'stretch' : 'end'"
      :size="confirm.kind === 'stretch' ? 'xs' : 'sm'"
      :loading="loading"
      @confirm="onConfirm"
    />

    <KitH code="TlSelect">Выпадающий список</KitH>
    <KitDemo
      title="Варианты"
      prop="placeholder · multiple · item.description · item.disabled · compact"
      note="Стрелки, поиск по первым буквам, Esc. Значение пункта может быть '' («Все годы»). multiple — v-model массивом, список не закрывается по клику"
      bg="white"
    >
      <div class="tl-grid tl-grid-3">
        <TlSelect v-model="docType" label="Тип документа" :items="docTypes" placeholder="Выберите тип" />
        <TlSelect v-model="year" label="Учебный год" :items="years" />
        <TlSelect v-model="status" label="Статус группы" :items="statuses" multiple placeholder="Любой" />
      </div>
      <div class="tl-row ko-mt">
        <TlSelect v-model="year" :items="years" compact prefix-icon="mdi-calendar-blank-outline" />
        <span class="ko-muted">
          год: <b>{{ year === '' ? "'' (все)" : year }}</b> · статус: <b>{{ status.join(', ') || '—' }}</b> · тип: <b>{{ docType ?? '—' }}</b>
        </span>
      </div>
    </KitDemo>

    <KitDemo
      title="Поиск и выбранные сверху"
      prop="searchable · searchPlaceholder · emptyText · selectedFirst"
      note="searchable — поле поиска над списком, по началу слова, стрелки и Enter прямо из поля. selectedFirst — при каждом открытии выбранные пункты первыми; пока список открыт, порядок не меняется. В multiple выбранные пункты с заливкой"
      bg="white"
    >
      <div class="tl-grid tl-grid-3">
        <TlSelect v-model="teacher" label="Педагог" :items="teachers" searchable placeholder="Выберите педагога" />
        <TlSelect
          v-model="teacherMany"
          label="Педагоги"
          :items="teachers"
          searchable
          multiple
          selected-first
          placeholder="Любой"
        />
        <TlSelect v-model="status" label="Статус (selectedFirst)" :items="statuses" multiple selected-first placeholder="Любой" />
      </div>
      <p class="ko-muted ko-mt">педагог: <b>{{ teacher ?? '—' }}</b> · педагоги: <b>{{ teacherMany.join(', ') || '—' }}</b></p>
    </KitDemo>

    <KitH code="TlPopover">Панель у кнопки</KitH>
    <KitDemo title="Фильтр" prop="title · width · side · align · v-model:open · slot { close }" bg="white">
      <div class="tl-row">
        <TlPopover v-model:open="filter.open" title="Фильтр" :width="300">
          <template #trigger>
            <TlButton icon="mdi-filter-variant" :variant="filter.open ? 'soft' : 'outline'">Фильтр</TlButton>
          </template>
          <template #default="{ close }">
            <div class="tl-stack" style="gap: 14px">
              <TlSelect
                v-model="filter.office"
                label="Филиал"
                size="md"
                :items="[{ value: 1, label: 'Центр' }, { value: 2, label: 'Левый берег' }, { value: 3, label: 'Подол' }]"
              />
              <TlSwitch v-model="filter.debt" label="Только с долгом" />
              <div class="tl-row" style="justify-content: flex-end">
                <TlButton size="sm" variant="ghost" @click="close">Сбросить</TlButton>
                <TlButton size="sm" color="brand" variant="solid" @click="close">Применить</TlButton>
              </div>
            </div>
          </template>
        </TlPopover>
        <TlPopover side="top" align="center" :width="260">
          <template #trigger>
            <TlIconButton icon="mdi-information-outline" label="Что это" variant="ghost" />
          </template>
          <p class="ko-p">Сверху по центру, без заголовка. Esc или клик мимо — закрыть, фокус вернётся на кнопку.</p>
        </TlPopover>
      </div>
    </KitDemo>

    <KitH code="TlToaster">Тосты</KitH>
    <KitDemo
      title="useTlToast()"
      prop="success · error · warning · info"
      note="Внизу по центру, 5 с, пауза при наведении, клик или смахивание вниз — закрыть, не больше трёх сразу"
      bg="white"
    >
      <div class="tl-row">
        <TlButton size="sm" @click="toast.success('Платёж ПР-000231 проведён')">success</TlButton>
        <TlButton size="sm" @click="toast.error('500: не удалось сохранить документ')">error</TlButton>
        <TlButton size="sm" @click="toast.warning('В кассе на 350 ₴ меньше, чем по документам')">warning</TlButton>
        <TlButton size="sm" @click="toast.info('Укажите «Название урока»')">info</TlButton>
      </div>
    </KitDemo>

    <KitH :code="['TlMenu', 'TlTooltip']">Меню и подсказка</KitH>
    <KitDemo title="Меню" prop="size · title · width · location · activatorVariant · item.hint/danger/disabled" bg="white">
      <div class="tl-row">
        <TlMenu :items="items" size="sm" />
        <TlMenu :items="items" />
        <TlMenu :items="items" size="lg" title="Платёж ПР-000231" :width="260" />
        <TlMenu :items="items" activator-variant="ghost" icon="mdi-dots-vertical" location="bottom-start" />
        <TlMenu :items="items" activator-variant="soft" activator-size="lg" />
        <TlMenu :items="items" location="top-start">
          <template #activator="{ props: act }">
            <TlButton v-bind="act" icon-end="mdi-chevron-down">Свой активатор</TlButton>
          </template>
        </TlMenu>
        <span class="ko-muted">последнее действие: <b>{{ last }}</b></span>
      </div>
    </KitDemo>
    <KitDemo title="Подсказка" prop="variant · location · title · content-slot" bg="white">
      <div class="tl-row">
        <TlTooltip text="Тёмная подсказка сверху"><TlButton size="sm">dark · top</TlButton></TlTooltip>
        <TlTooltip text="Светлая снизу" variant="light" location="bottom"><TlButton size="sm">light · bottom</TlButton></TlTooltip>
        <TlTooltip text="Слева" location="left"><TlButton size="sm">left</TlButton></TlTooltip>
        <TlTooltip text="Справа" location="right"><TlButton size="sm">right</TlButton></TlTooltip>
        <TlTooltip title="Отсрочка" text="Семья обещала оплатить до 15.11. После — напоминание администратору." variant="light">
          <TlBadge color="amber" icon="mdi-clock-outline">с заголовком</TlBadge>
        </TlTooltip>
        <TlTooltip>
          <TlIconButton icon="mdi-information-outline" label="Подробнее" variant="ghost" />
          <template #content><b>Слот content:</b> любая разметка, например <TlAmount :value="18450" /></template>
        </TlTooltip>
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.ko-muted {
  font-size: 13px;
  color: var(--tl-ink-3);
}
.ko-mt {
  margin-top: 16px;
}
.ko-p {
  margin: 0;
  font-size: 14px;
  color: var(--tl-ink-2);
}
</style>
