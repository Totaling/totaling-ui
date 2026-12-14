<script setup lang="ts">
// Счётчик-«таблетка» в шапке панели: «Просрочено 3».
//   color (по умолч. neutral), variant soft | solid | outline, size sm | md | lg,
//   hot — короткая запись для red, icon — иконка слева, label можно опустить (только число).
import { computed } from 'vue'
import { tlPaint } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  label?: string
  value: number | string
  color?: TlColor
  variant?: 'soft' | 'solid' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  hot?: boolean
  icon?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: 'neutral',
  variant: 'soft',
  size: 'md',
})

const c = computed<TlColor>(() => (props.hot ? 'red' : props.color))
</script>

<template>
  <span class="tl-counter" :class="[...tlPaint(c, variant, false), `tl-counter--${size}`, `tl-counter--${variant}`]">
    <TlIcon v-if="icon" :icon="icon" class="tl-counter__ic" />
    <template v-if="label">{{ label }}</template>
    <b class="tl-num">{{ value }}</b>
  </span>
</template>

<style scoped>
.tl-counter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-width: 1px;
  border-style: solid;
  border-radius: var(--tl-r-pill);
  font-family: var(--tl-font);
  white-space: nowrap;
}
.tl-counter--sm {
  padding: 1px 8px;
  font-size: 12px;
}
.tl-counter--md {
  padding: 3px 11px;
  font-size: 13px;
}
.tl-counter--lg {
  padding: 5px 14px;
  font-size: 14px;
}
.tl-counter b {
  font-weight: 600;
}
/* нейтральный soft — как в прототипе: серый текст, число основным цветом */
.tl-counter.tl-c-neutral.tl-paint-soft {
  color: var(--tl-ink-2);
}
.tl-counter.tl-c-neutral.tl-paint-soft b {
  color: var(--tl-ink);
}
.tl-counter__ic {
  font-size: 1.15em;
}
</style>
