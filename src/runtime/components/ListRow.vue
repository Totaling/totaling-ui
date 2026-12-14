<script setup lang="ts">
// Строка списка внутри панели: персонал, документы, учебники, записи смены.
//   density   compact | default | comfortable
//   tone      default | любой цвет набора — подсветка строки (фон + полоса слева)
//             (устаревшее danger = red)
//   bar       только цветная полоса слева, без фона
//   divider   линия между строками (по умолч. да)
//   clickable — строка-кнопка (внутри тогда без других кнопок!); chevron — «›» справа
//   actionsOnHover — содержимое trailing видно при наведении
//
// Слоты: leading, default (заголовок), meta, trailing.
import { computed } from 'vue'
import TlIcon from './Icon.vue'
import type { TlColor, TlDensity } from '../utils/tlVariant'

interface Props {
  title?: string
  meta?: string
  tone?: 'default' | 'danger' | TlColor
  bar?: boolean
  density?: TlDensity
  divider?: boolean
  clickable?: boolean
  chevron?: boolean
  actionsOnHover?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tone: 'default',
  density: 'default',
  divider: true,
})

defineEmits<{ click: [] }>()

const color = computed(() => (props.tone === 'danger' ? 'red' : props.tone))
</script>

<template>
  <component
    :is="clickable ? 'button' : 'div'"
    :type="clickable ? 'button' : undefined"
    class="tl-lr"
    :class="[
      `tl-lr--${density}`,
      color !== 'default' ? `tl-c-${color} ${bar ? 'tl-lr--bar' : 'tl-lr--tone'}` : '',
      { 'tl-lr--click': clickable, 'tl-lr--hover-acts': actionsOnHover, 'tl-lr--nodiv': !divider },
    ]"
    @click="clickable && $emit('click')"
  >
    <div v-if="$slots.leading" class="tl-lr__lead"><slot name="leading" /></div>
    <div class="tl-lr__body">
      <div class="tl-lr__title"><slot>{{ title }}</slot></div>
      <div v-if="meta || $slots.meta" class="tl-lr__meta"><slot name="meta">{{ meta }}</slot></div>
    </div>
    <div v-if="$slots.trailing" class="tl-lr__trail"><slot name="trailing" /></div>
    <TlIcon v-if="chevron" icon="mdi-chevron-right" class="tl-lr__chev" />
  </component>
</template>

<style scoped>
.tl-lr {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 13px 22px;
  border: none;
  border-bottom: 1px solid var(--tl-line-2);
  background: transparent;
  font-family: var(--tl-font);
  color: var(--tl-ink);
  text-align: left;
}
.tl-lr--compact {
  padding: 8px 18px;
  gap: 10px;
}
.tl-lr--comfortable {
  padding: 18px 26px;
  gap: 16px;
}
.tl-lr:last-child,
.tl-lr--nodiv {
  border-bottom-color: transparent;
}
.tl-lr--click {
  cursor: pointer;
  transition: background 0.12s;
}
.tl-lr--click:hover {
  background: var(--tl-head);
}
.tl-lr--click:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--tl-ring-color);
}
.tl-lr__lead {
  flex: none;
  display: flex;
  align-items: center;
}
.tl-lr__body {
  flex: 1;
  min-width: 0;
}
.tl-lr__title {
  font-size: 15px;
  font-weight: 500;
}
.tl-lr--compact .tl-lr__title {
  font-size: 14px;
}
.tl-lr__meta {
  margin-top: 2px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-lr__meta :deep(.tl-num),
.tl-lr__meta :deep(b) {
  color: var(--tl-ink-2);
}
.tl-lr__trail {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: right;
  white-space: nowrap;
}
.tl-lr__chev {
  flex: none;
  color: var(--tl-ink-3);
  font-size: 20px;
}
.tl-lr--hover-acts .tl-lr__trail {
  opacity: 0;
  transition: opacity 0.14s;
}
.tl-lr--hover-acts:hover .tl-lr__trail,
.tl-lr--hover-acts:focus-within .tl-lr__trail {
  opacity: 1;
}
@media (hover: none) {
  .tl-lr--hover-acts .tl-lr__trail {
    opacity: 1;
  }
}
.tl-lr--tone {
  background: var(--c-wash);
  box-shadow: inset 4px 0 0 var(--c-solid);
}
.tl-lr--tone.tl-c-red {
  background: var(--tl-red-bg);
}
.tl-lr--bar {
  box-shadow: inset 4px 0 0 var(--c-solid);
}
@media (max-width: 560px) {
  .tl-lr {
    flex-wrap: wrap;
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
