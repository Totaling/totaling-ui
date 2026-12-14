<script setup lang="ts">
import type { TlTimelineItem } from '@totaling/ui/types'
import { TL_COLORS } from '@totaling/ui/runtime'

const noticeVariants = ['soft', 'outline', 'accent', 'solid'] as const
const closed = ref(false)

const log: TlTimelineItem[] = [
  { id: 1, title: 'Ольга создала платёж ПР-000231', time: '11.11.2026 · 09:12', key: true },
  { id: 2, title: 'Ирина изменила сумму', time: '11.11.2026 · 09:20', diff: { from: '2 400 ₴', to: '2 160 ₴' } },
  { id: 3, title: 'Комментарий администратора', time: '11.11.2026 · 09:21', comment: 'Скидка многодетным, справка в деле.' },
  { id: 4, title: 'Документ аннулирован', time: '11.11.2026 · 10:02', color: 'red', icon: 'mdi-close' },
]
const tlVariants = ['plain', 'line', 'cards'] as const
const progress = ref(64)
</script>

<template>
  <div>
    <KitH code="TlNotice">Пояснение</KitH>
    <KitDemo title="Цвет × вид" prop="color · variant">
      <KitMatrix :rows="noticeVariants" :cols="['brand', 'blue', 'green', 'amber', 'red', 'neutral'] as const" row-title="variant">
        <template #default="{ row, col }">
          <div style="width: 160px"><TlNotice :color="col" :variant="row" size="sm">Текст пояснения</TlNotice></div>
        </template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Размер, заголовок, иконка, действие, закрытие" prop="size · title · icon · action · closable" bg="white">
      <div class="tl-stack" style="gap: 12px">
        <TlNotice color="blue" size="sm" icon="mdi-information-outline">sm — короткая подсказка под полем.</TlNotice>
        <TlNotice color="amber" title="Отсрочка истекает" icon="mdi-clock-alert-outline">
          У 5 семей отсрочка заканчивается завтра. Напомните им до конца дня.
          <template #action><TlButton size="sm" color="amber" variant="solid">Открыть список</TlButton></template>
        </TlNotice>
        <TlNotice v-if="!closed" color="green" size="lg" title="Смена закрыта, касса сошлась" icon="mdi-check-circle-outline" closable @close="closed = true">
          lg · closable — нажмите крестик.
        </TlNotice>
        <TlButton v-else size="xs" variant="ghost" @click="closed = false">вернуть пояснение</TlButton>
        <TlNotice color="red" variant="solid" title="Нет связи с сервером" icon="mdi-wifi-off">Изменения сохранятся, когда связь вернётся.</TlNotice>
      </div>
    </KitDemo>

    <KitH code="TlEmpty">Пустое состояние</KitH>
    <KitDemo title="Размер, иконка, выравнивание" prop="size · iconStyle · color · align · action" bg="white">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <TlEmpty size="sm" icon="mdi-format-list-checks" title="Задач нет" text="sm · plain" />
        <TlEmpty icon="mdi-cash-remove" icon-style="circle" title="Платежей ещё не было" text="md · circle">
          <template #action><TlButton size="sm" color="brand" variant="solid" icon="mdi-plus">Внести платёж</TlButton></template>
        </TlEmpty>
        <TlEmpty size="lg" icon="mdi-account-search-outline" icon-style="circle" color="blue" title="Никого не нашли" text="lg · blue" />
        <TlEmpty align="left" icon="mdi-truck-outline" icon-style="circle" color="amber" title="Поставок нет" text="align: left" />
      </div>
    </KitDemo>

    <KitH code="TlTimeline">Журнал</KitH>
    <KitDemo title="Вид" prop="variant · size · color · item.color/icon/diff/comment" bg="white">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <div v-for="v in tlVariants" :key="v">
          <div class="kfb-cap">{{ v }}</div>
          <TlTimeline :items="log" :variant="v" />
        </div>
      </div>
      <div class="tl-grid tl-grid-3" style="align-items: start; margin-top: 18px">
        <div>
          <div class="kfb-cap">size sm · color blue</div>
          <TlTimeline :items="log" size="sm" color="blue" variant="line" />
        </div>
      </div>
    </KitDemo>

    <KitH :code="['TlProgress', 'TlSpinner', 'TlSkeleton']">Прогресс и загрузка</KitH>
    <KitDemo title="Прогресс: цвет и размер" prop="color · size · shape" bg="white">
      <div class="tl-grid tl-grid-2">
        <div class="tl-stack" style="gap: 12px">
          <TlProgress v-for="c in TL_COLORS" :key="c" :value="progress" :color="c" :label="c" show-value="percent" />
        </div>
        <div class="tl-stack" style="gap: 14px">
          <TlProgress v-for="s in ['xs', 'sm', 'md', 'lg'] as const" :key="s" :value="progress" :size="s" :label="`size ${s}`" />
          <TlProgress :value="progress" size="lg" shape="square" label="shape: square" />
          <div class="tl-row">
            <TlButton size="xs" @click="progress = Math.max(0, progress - 10)">−10</TlButton>
            <TlButton size="xs" @click="progress = Math.min(100, progress + 10)">+10</TlButton>
          </div>
        </div>
      </div>
    </KitDemo>
    <KitDemo title="Прогресс: пороги, метка, штрихи, бесконечный" prop="auto · warnAt · dangerAt · invert · marker · striped · indeterminate · showValue" bg="white">
      <div class="tl-grid tl-grid-2">
        <TlProgress :value="progress" color="auto" :warn-at="70" :danger-at="90" label="Заполненность склада — auto: ≥70 жёлтый, ≥90 красный" show-value="percent" />
        <TlProgress :value="progress" color="auto" invert :warn-at="50" :danger-at="25" label="План продаж — invert: ≤50 жёлтый, ≤25 красный" show-value="fraction" :max="100" />
        <TlProgress :value="progress" :marker="80" label="С отметкой плана 80" show-value />
        <TlProgress :value="progress" striped color="green" label="striped" />
        <TlProgress indeterminate label="Загружается…" />
        <TlProgress :value="12" :max="20" show-value="fraction" label="Учебники выданы" color="blue" />
      </div>
    </KitDemo>
    <KitDemo title="Спиннер" prop="variant · size · color · label · block" bg="white">
      <div class="tl-row">
        <TlSpinner v-for="s in ['xs', 'sm', 'md', 'lg', 'xl'] as const" :key="s" :size="s" />
        <TlDivider vertical />
        <TlSpinner v-for="s in ['sm', 'md', 'lg'] as const" :key="'d' + s" variant="dots" :size="s" color="blue" />
        <TlDivider vertical />
        <TlSpinner label="Загрузка платежей…" color="green" />
      </div>
      <TlSpinner block label="block — по центру блока" size="lg" />
    </KitDemo>
    <KitDemo title="Заглушки загрузки" prop="TlSkeleton · variant · lines · animated" bg="white">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <TlSkeleton variant="text" :lines="3" />
        <TlSkeleton variant="block" height="88px" />
        <div class="tl-row"><TlSkeleton variant="circle" :size="48" /><TlSkeleton variant="text" :lines="2" width="160px" /></div>
        <TlSkeleton variant="row" />
        <TlSkeleton variant="table" :lines="4" />
        <TlSkeleton variant="text" :lines="3" :animated="false" />
      </div>
    </KitDemo>

    <KitH code="TlDivider">Разделитель</KitH>
    <KitDemo title="Вид, подпись, вертикальный" prop="variant · strength · label · align · spacing · vertical" bg="white">
      <TlDivider />
      <TlDivider variant="dashed" />
      <TlDivider variant="dotted" strength="strong" />
      <TlDivider label="или" />
      <TlDivider label="Ноябрь 2026" align="start" spacing="lg" />
      <div class="tl-row" style="height: 32px">
        <span>Касса</span><TlDivider vertical /><span>Склад</span><TlDivider vertical variant="dashed" /><span>Сотрудники</span>
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.kfb-cap {
  margin-bottom: 8px;
  font-family: var(--tl-mono);
  font-size: 11.5px;
  color: var(--tl-ink-3);
}
</style>
