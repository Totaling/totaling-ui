<script setup lang="ts">
// Панель у кнопки с любым содержимым: фильтры, быстрая форма, пояснение с действиями.
// На Reka UI Popover: Esc и клик мимо закрывают, фокус переходит внутрь и возвращается.
//   side    bottom (по умолч.) | top | left | right;  align  start (по умолч.) | center | end
//   width   ширина панели, px (по умолч. по содержимому)
//   title   заголовок панели; padding — false, если содержимое со своими отступами
//   v-model:open — открыть или закрыть снаружи (необязательно)
// Слоты: trigger — кнопка (должна принимать атрибуты на корень, как TlButton);
//        default — содержимое, получает { close }.
//
//   <TlPopover title="Фильтр" :width="300">
//     <template #trigger><TlButton icon="mdi-filter-variant">Фильтр</TlButton></template>
//     <template #default="{ close }"> … <TlButton @click="close">Применить</TlButton> </template>
//   </TlPopover>
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'

const props = withDefaults(
  defineProps<{
    side?: 'bottom' | 'top' | 'left' | 'right'
    align?: 'start' | 'center' | 'end'
    width?: number
    title?: string
    padding?: boolean
  }>(),
  { side: 'bottom', align: 'start', padding: true },
)

const open = defineModel<boolean>('open', { default: false })

function close() {
  open.value = false
}
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger as-child>
      <slot name="trigger" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        class="tl-pop tl-popover"
        :class="{ 'tl-popover--flush': !props.padding }"
        :side="side"
        :align="align"
        :side-offset="6"
        :collision-padding="8"
        :style="width ? { width: `${width}px` } : undefined"
        @keydown.esc.stop="close"
      >
        <div v-if="title" class="tl-popover__title">{{ title }}</div>
        <slot :close="close" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>

<!-- Панель рендерится порталом в <body> — стили без scoped. -->
<style>
.tl-popover {
  max-width: calc(100vw - 16px);
  max-height: var(--reka-popper-available-height, 70vh);
  padding: 16px;
}
.tl-popover--flush {
  padding: 0;
}
.tl-popover__title {
  margin-bottom: 12px;
  font-size: 15px;
  font-weight: 600;
  color: var(--tl-ink);
}
</style>
