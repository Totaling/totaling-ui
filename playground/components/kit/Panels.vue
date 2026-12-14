<script setup lang="ts">
const panelSurfaces = ['card', 'flat', 'outline', 'soft', 'tinted', 'plain'] as const
const open = ref(true)
</script>

<template>
  <div>
    <KitH code="TlPageHeader">Шапка экрана</KitH>
    <KitDemo title="Размеры" prop="size · subtitle · icon · color · divider" bg="app">
      <div class="tl-stack" style="gap: 22px">
        <TlPageHeader title="Ученики" subtitle="148 активных · Pro School" size="sm" />
        <TlPageHeader title="Касса" subtitle="Смена открыта в 08:52 · Ольга Петренко" icon="mdi-cash-register" divider>
          <template #title-after><TlBadge color="green" dot>Открыта</TlBadge></template>
          <template #actions>
            <TlButton icon="mdi-printer-outline">Печать</TlButton>
            <TlButton color="brand" variant="solid" icon="mdi-plus">Платёж</TlButton>
          </template>
        </TlPageHeader>
        <TlPageHeader title="Сводка филиала" size="lg" icon="mdi-chart-box-outline" color="blue">
          <template #meta><span class="kp-muted">обновлено 11.11.2026 · 09:40</span></template>
          <template #below>
            <TlTabs model-value="d" :items="[{ value: 'd', label: 'День' }, { value: 'w', label: 'Неделя' }, { value: 'm', label: 'Месяц' }]" variant="underline" />
          </template>
        </TlPageHeader>
      </div>
    </KitDemo>

    <KitH code="TlPanel">Панель</KitH>
    <KitDemo title="Поверхность" prop="surface" bg="app">
      <div class="tl-grid tl-grid-3">
        <TlPanel padded v-for="s in panelSurfaces" :key="s" :title="s" :surface="s" subtitle="подзаголовок">
          Содержимое панели: список, таблица, форма.
        </TlPanel>
      </div>
    </KitDemo>
    <KitDemo title="Шапка, акцент, иконка" prop="header · accent · icon · color" bg="app">
      <div class="tl-grid tl-grid-3">
        <TlPanel padded title="header: tinted" icon="mdi-format-list-checks">Серая шапка с линией — по умолчанию.</TlPanel>
        <TlPanel padded title="header: plain" header="plain" icon="mdi-format-list-checks">Шапка без заливки.</TlPanel>
        <TlPanel padded header="none">header: none — без шапки, только содержимое.</TlPanel>
        <TlPanel padded title="accent: top" accent="top" color="brand">Цветная полоса сверху.</TlPanel>
        <TlPanel padded title="accent: left · red" accent="left" color="red" icon="mdi-alert-outline">Полоса слева — для тревожных блоков.</TlPanel>
        <TlPanel padded title="tinted · amber" surface="tinted" color="amber" icon="mdi-truck-outline">Цветная подложка.</TlPanel>
      </div>
    </KitDemo>
    <KitDemo title="Плотность, скругление, тень, подвал, сворачивание" prop="density · radius · elevation · footerText · collapsible · padded" bg="app">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <TlPanel padded title="compact" density="compact">Плотные отступы.</TlPanel>
        <TlPanel padded title="default">Обычные отступы.</TlPanel>
        <TlPanel padded title="comfortable" density="comfortable">Просторные отступы.</TlPanel>
        <TlPanel padded title="radius: none" radius="none" :elevation="0">Прямые углы, без тени.</TlPanel>
        <TlPanel padded title="radius: sm · elevation 3" radius="sm" :elevation="3">Мягкая карточка.</TlPanel>
        <TlPanel padded title="С подвалом" footer-text="Все задачи" footer-to="/">Ссылка внизу панели.</TlPanel>
        <TlPanel padded v-model:open="open" title="Сворачивается" collapsible subtitle="нажмите на шапку">
          Скрытое содержимое: дополнительные поля, история.
        </TlPanel>
        <TlPanel title="Без padded — для списков">
          <TlListRow title="Строка вплотную к краям" meta="padded не указан" />
          <TlListRow title="Удобно для списков и таблиц" meta="без внутренних полей" :divider="false" />
        </TlPanel>
        <TlPanel padded title="Задачи" icon="mdi-format-list-checks">
          <template #counters>
            <TlCounter label="Мои" :value="4" size="sm" />
            <TlCounter label="Просрочено" :value="1" size="sm" hot />
          </template>
          <template #actions><TlIconButton icon="mdi-plus" label="Добавить" size="sm" /></template>
          Слоты counters и actions в шапке.
        </TlPanel>
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.kp-muted {
  font-size: 13px;
  color: var(--tl-ink-3);
}
</style>
