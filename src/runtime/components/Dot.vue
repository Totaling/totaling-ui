<script setup lang="ts">
// Цветная точка-маркер: приоритет задачи, отметка записи, цвет кабинета.
//   color  — цвет набора или 'muted'; custom — любой CSS-цвет (кабинет, должность)
//   size   — xs 6 | sm 7 | md 9 | lg 11 | xl 14 или число в px
//   ring   — ореол вокруг (как индикатор открытой смены), pulse — мигание
//   shape  — circle | square (квадратик со скруглением — для легенд)
// Устаревшие tone/color(string) поддержаны: tone = color.
import { computed } from 'vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  color?: TlColor | 'muted'
  tone?: TlColor | 'muted'
  custom?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  ring?: boolean
  pulse?: boolean
  shape?: 'circle' | 'square'
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  shape: 'circle',
})

const px = { xs: 6, sm: 7, md: 9, lg: 11, xl: 14 } as const
const c = computed(() => props.color ?? props.tone ?? 'muted')
const style = computed(() => {
  const s = typeof props.size === 'number' ? props.size : px[props.size]
  return {
    width: `${s}px`,
    height: `${s}px`,
    ...(props.custom ? { '--c-solid': props.custom, '--c-soft': `color-mix(in srgb, ${props.custom} 18%, white)` } : {}),
  }
})
</script>

<template>
  <span
    class="tl-dot"
    :class="[c === 'muted' ? 'tl-dot--muted' : `tl-c-${c}`, `tl-dot--${shape}`, { 'tl-dot--ring': ring, 'tl-dot--pulse': pulse }]"
    :style="style"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    :title="label"
  />
</template>

<style scoped>
.tl-dot {
  display: inline-block;
  flex: none;
  background: var(--c-solid);
  vertical-align: middle;
}
.tl-dot--muted {
  --c-solid: var(--tl-line-strong);
  --c-soft: var(--tl-soft);
}
.tl-dot--circle {
  border-radius: 50%;
}
.tl-dot--square {
  border-radius: 3px;
}
.tl-dot--ring {
  box-shadow: 0 0 0 4px var(--c-soft);
}
.tl-dot--pulse {
  animation: tl-dot-pulse 1.6s ease-out infinite;
}
@keyframes tl-dot-pulse {
  0% {
    box-shadow: 0 0 0 0 var(--c-solid);
  }
  70% {
    box-shadow: 0 0 0 8px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tl-dot--pulse {
    animation: none;
  }
}
</style>
