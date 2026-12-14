<script setup lang="ts">
// Статус точкой и цветным текстом (.st): статусы задач, отметка прихода.
//   color   red | amber | blue | green | brand | dark | neutral | muted | off
//   size    sm | md | lg
//   variant dot (точка) | ring (точка с ореолом, как «смена открыта») | pulse (мигающая)
//   plain   — текст обычным цветом, цветная только точка
// Устаревший проп tone — синоним color.
import { computed } from 'vue'
import type { TlColor } from '../utils/tlVariant'

export type TlStatusColor = TlColor | 'muted' | 'off'

interface Props {
  color?: TlStatusColor
  tone?: TlStatusColor
  size?: 'sm' | 'md' | 'lg'
  variant?: 'dot' | 'ring' | 'pulse'
  plain?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'dot',
})

const c = computed(() => props.color ?? props.tone ?? 'muted')
const cls = computed(() => {
  if (c.value === 'muted') return 'tl-st--muted'
  if (c.value === 'off') return 'tl-st--off'
  return `tl-c-${c.value}`
})
</script>

<template>
  <span class="tl-st" :class="[cls, `tl-st--${size}`, `tl-st--${variant}`, { 'tl-st--plain': plain }]">
    <i aria-hidden="true" />
    <slot />
  </span>
</template>

<style scoped>
.tl-st {
  --dot: var(--c-solid);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--c-text);
  font-family: var(--tl-font);
  font-weight: 500;
  white-space: nowrap;
}
.tl-st--muted {
  --dot: var(--tl-ink-4);
  --c-soft: var(--tl-soft);
  color: var(--tl-ink-3);
}
.tl-st--off {
  --dot: var(--tl-line-strong);
  --c-soft: var(--tl-soft);
  color: var(--tl-ink-3);
  text-decoration: line-through;
}
.tl-st--plain {
  color: var(--tl-ink);
}
.tl-st--sm {
  font-size: 13px;
  gap: 6px;
}
.tl-st--md {
  font-size: 14px;
}
.tl-st--lg {
  font-size: 15.5px;
  gap: 10px;
}
.tl-st i {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dot);
}
.tl-st--sm i {
  width: 7px;
  height: 7px;
}
.tl-st--lg i {
  width: 10px;
  height: 10px;
}
.tl-st--ring i {
  box-shadow: 0 0 0 4px var(--c-soft);
}
.tl-st--pulse i {
  animation: tl-pulse 1.6s ease-out infinite;
}
@keyframes tl-pulse {
  0% {
    box-shadow: 0 0 0 0 var(--dot);
  }
  70% {
    box-shadow: 0 0 0 7px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tl-st--pulse i {
    animation: none;
    box-shadow: 0 0 0 4px var(--c-soft);
  }
}
</style>
