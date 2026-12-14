<script setup lang="ts">
// Всплывающая подсказка на Reka UI Tooltip. Оборачивает любой элемент:
//   <TlTooltip text="Касса скрыта по роли"><TlIconButton … /></TlTooltip>
//   variant dark (по умолч.) | light; location top | bottom | left | right;
//   maxWidth; title — жирная строка над текстом; слот content — своя разметка.
// Задержка появления общая — TooltipProvider внутри <TlProvider> в app.vue (обязателен).
import { TooltipContent, TooltipPortal, TooltipRoot, TooltipTrigger } from 'reka-ui'

interface Props {
  text?: string
  title?: string
  variant?: 'dark' | 'light'
  location?: 'top' | 'bottom' | 'left' | 'right'
  maxWidth?: number
}

withDefaults(defineProps<Props>(), {
  variant: 'dark',
  location: 'top',
  maxWidth: 280,
})
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger as-child>
      <!-- обёртка ловит наведение и над недоступной кнопкой -->
      <span class="tl-tip__act"><slot /></span>
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent
        class="tl-tip"
        :class="`tl-tip--${variant}`"
        :side="location"
        :side-offset="6"
        :collision-padding="8"
        :style="{ maxWidth: `${maxWidth}px` }"
      >
        <div v-if="title" class="tl-tip__title">{{ title }}</div>
        <slot name="content">{{ text }}</slot>
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
</template>

<style scoped>
.tl-tip__act {
  display: inline-flex;
}
</style>

<!-- содержимое подсказки рендерится порталом в <body> — стили без scoped -->
<style>
.tl-tip__title {
  margin-bottom: 2px;
  font-weight: 600;
}
.tl-tip--light .tl-tip__title {
  color: var(--tl-ink);
}
</style>
