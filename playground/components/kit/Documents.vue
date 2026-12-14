<script setup lang="ts">
import type { TlFileItem, TlReceiptRow } from '@totaling/ui/types'

const rcpt: TlReceiptRow[] = [
  { label: 'Обучение · ноябрь', value: 2400 },
  { label: 'Учебник «English Kids 2»', value: 650 },
  { separator: true, label: '' },
  { label: 'Скидка многодетным', value: 240, negative: true },
]
const rcptSurfaces = ['soft', 'flat', 'dashed', 'plain'] as const
const rcptTotals = ['green', 'brand', 'red', 'ink'] as const

const files = ref<TlFileItem[]>([
  { id: 1, name: 'Паспорт_Петренко.pdf', meta: 'PDF · 1,2 МБ · 07.11.2026' },
  { id: 2, name: 'Договор_2026.docx', meta: 'DOCX · 84 КБ · 01.09.2026' },
])
function addFiles(list: File[]) {
  files.value = [...files.value, ...list.map((f, i) => ({ id: Date.now() + i, name: f.name, meta: `${Math.ceil(f.size / 1024)} КБ` }))]
}
const abarSurfaces = ['glass', 'solid', 'tinted', 'dark'] as const
</script>

<template>
  <div>
    <KitH :code="['TlSheet', 'TlSection']">Документ</KitH>
    <KitDemo title="Лист документа" prop="width · surface · paper · docNo · status/actions" bg="app">
      <TlSheet title="Приходный ордер" doc-no="ПР-000231" width="medium" paper>
        <template #status><TlBadge color="green" dot>Проведён</TlBadge></template>
        <template #actions><TlButton size="sm" icon="mdi-printer-outline">Печать</TlButton></template>
        <TlSection title="Плательщик" n="1">
          <TlKv label="Семья" value="Коваленко" />
          <TlKv label="Ученик" value="Маша, 8 лет" />
        </TlSection>
        <TlSection title="Состав" n="2">
          <TlReceipt :rows="rcpt" :total="2810" />
        </TlSection>
        <TlSection title="Комментарий" title-style="normal" :divider="false">
          Оплата за ноябрь, учебник выдан на руки.
        </TlSection>
      </TlSheet>
    </KitDemo>
    <KitDemo title="Ширина и поверхность листа" prop="width · surface · radius · elevation" bg="app">
      <div class="tl-stack" style="gap: 14px">
        <TlSheet title="narrow · flat" width="narrow">
          <TlSection title-style="none" :divider="false">Узкий лист — анкеты, короткие формы.</TlSection>
        </TlSheet>
        <TlSheet title="full · outline · radius sm" surface="outline" radius="sm">
          <TlSection title-style="none" :divider="false">Широкий лист с рамкой.</TlSection>
        </TlSheet>
        <TlSheet title="full · tinted · elevation 2" surface="tinted" color="blue" :elevation="2">
          <TlSection title-style="none" :divider="false">Цветной лист. Содержимое листа — разделы TlSection, у них свои отступы.</TlSection>
        </TlSheet>
      </div>
    </KitDemo>
    <KitDemo title="Раздел документа" prop="titleStyle · density · divider · tinted · color · n · aside" bg="white">
      <div class="tl-grid tl-grid-2" style="align-items: start">
        <TlSection title="upper (по умолчанию)" n="1">Заголовок заглавными.</TlSection>
        <TlSection title="normal" title-style="normal">Обычный заголовок.</TlSection>
        <TlSection title="tinted · amber" tinted color="amber">
          <template #aside><TlBadge color="amber" size="sm">важно</TlBadge></template>
          Раздел на подложке со слотом aside.
        </TlSection>
        <TlSection title="compact, без линии" density="compact" :divider="false">Плотный раздел.</TlSection>
      </div>
    </KitDemo>

    <KitH code="TlReceipt">Чек / расчёт</KitH>
    <KitDemo title="Поверхность" prop="surface" bg="white">
      <div class="tl-grid tl-grid-4">
        <div v-for="s in rcptSurfaces" :key="s">
          <div class="kd-cap">{{ s }}</div>
          <TlReceipt :rows="rcpt" :total="2810" :surface="s" />
        </div>
      </div>
    </KitDemo>
    <KitDemo title="Размер и цвет итога" prop="size · totalColor · totalLabel · currency · after" bg="white">
      <div class="tl-grid tl-grid-4" style="align-items: start">
        <TlReceipt :rows="rcpt.slice(0, 2)" :total="3050" size="sm" total-color="green" />
        <TlReceipt :rows="rcpt.slice(0, 2)" :total="3050" total-color="brand" total-label="К оплате" />
        <TlReceipt :rows="rcpt.slice(0, 2)" :total="-350" size="lg" total-color="red" total-label="Расхождение" />
        <TlReceipt :rows="[{ label: 'Учебники', value: 12 }, { label: 'Тетради', value: 40 }]" :total="52" currency="шт." total-color="ink">
          <template #after><span class="kd-cap">слот after — примечание под итогом</span></template>
        </TlReceipt>
      </div>
    </KitDemo>

    <KitH code="TlFileDrop">Файлы</KitH>
    <KitDemo title="Раскладка, размер, только чтение" prop="layout · size · color · readonly · disabled" bg="white">
      <div class="tl-grid tl-grid-2" style="align-items: start">
        <TlFileDrop :files="files" @add="addFiles" @remove="(f) => (files = files.filter((x) => x.id !== f.id))" />
        <TlFileDrop :files="[]" layout="area" size="lg" text="Перетащите скан договора" @add="addFiles" />
        <TlFileDrop :files="files" readonly size="sm" />
        <TlFileDrop :files="[]" layout="area" size="sm" color="blue" disabled text="Загрузка недоступна" />
      </div>
    </KitDemo>

    <KitH code="TlActionBar">Панель действий</KitH>
    <KitDemo title="Поверхность" prop="surface · align · size · radius · position=static" bg="app">
      <div class="tl-stack" style="gap: 12px">
        <TlActionBar v-for="s in abarSurfaces" :key="s" position="static" :surface="s">
          <template #note>surface: {{ s }} · изменения не сохранены</template>
          <TlButton :variant="s === 'dark' ? 'soft' : 'outline'">Отмена</TlButton>
          <TlButton color="brand" variant="solid">Сохранить</TlButton>
        </TlActionBar>
        <TlActionBar position="static" align="end" size="sm" radius="md">
          <TlButton size="sm">Черновик</TlButton>
          <TlButton size="sm" color="brand" variant="solid">Провести</TlButton>
        </TlActionBar>
        <TlActionBar position="static" align="center" radius="none" surface="solid">
          <TlButton color="green" variant="solid" icon="mdi-check">Принять товар</TlButton>
        </TlActionBar>
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.kd-cap {
  margin-bottom: 6px;
  font-family: var(--tl-mono);
  font-size: 11.5px;
  color: var(--tl-ink-3);
}
</style>
