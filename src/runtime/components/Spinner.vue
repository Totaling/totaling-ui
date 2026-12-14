<script setup lang="ts">
// Индикатор загрузки: колесо или три точки, с подписью или без. Без Vuetify: SVG + CSS.
//   variant ring | dots; size xs 14 | sm 18 | md 24 | lg 36 | xl 52 | число px
//   color — цвет набора или current (цвет текста родителя: внутри кнопок)
//   label — подпись рядом («Загружаем список…»); block — по центру блока с отступами
import { computed } from 'vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  variant?: 'ring' | 'dots'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  color?: TlColor | 'current'
  label?: string
  block?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'ring',
  size: 'md',
  color: 'brand',
})

const PX = { xs: 14, sm: 18, md: 24, lg: 36, xl: 52 } as const
const px = computed(() => (typeof props.size === 'number' ? props.size : PX[props.size]))
const sizeName = computed(() => (typeof props.size === 'number' ? 'custom' : props.size))
// толщина линии в px → в единицах viewBox 24
const stroke = computed(() => ((px.value >= 36 ? 3 : 2) * 24) / px.value)
</script>

<template>
  <span
    class="tl-spin"
    :class="[color === 'current' ? 'tl-spin--current' : `tl-c-${color}`, `tl-spin--${sizeName}`, { 'tl-spin--block': block }]"
    role="status"
    :aria-label="label ?? 'Загрузка'"
  >
    <svg
      v-if="variant === 'ring'"
      class="tl-spin__ring"
      viewBox="0 0 24 24"
      :width="px"
      :height="px"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" :stroke-width="stroke" opacity="0.18" />
      <circle
        class="tl-spin__arc"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        :stroke-width="stroke"
        stroke-linecap="round"
        pathLength="100"
        stroke-dasharray="28 100"
      />
    </svg>
    <span v-else class="tl-spin__dots" aria-hidden="true"><i /><i /><i /></span>
    <span v-if="label" class="tl-spin__l">{{ label }}</span>
  </span>
</template>

<style scoped>
.tl-spin {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--tl-font);
  font-size: 14px;
  color: var(--tl-ink-3);
}
.tl-spin--block {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 32px 16px;
}
.tl-spin--current {
  --c-solid: currentColor;
  color: inherit;
}
.tl-spin__ring {
  flex: none;
  color: var(--c-solid);
  animation: tl-spin 0.8s linear infinite;
}
@keyframes tl-spin {
  to {
    transform: rotate(360deg);
  }
}
.tl-spin__dots {
  display: inline-flex;
  gap: 4px;
}
.tl-spin__dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--c-solid);
  animation: tl-dots 1s ease-in-out infinite;
}
.tl-spin--xs .tl-spin__dots i {
  width: 4px;
  height: 4px;
}
.tl-spin--sm .tl-spin__dots i {
  width: 5px;
  height: 5px;
}
.tl-spin--lg .tl-spin__dots i {
  width: 10px;
  height: 10px;
}
.tl-spin--xl .tl-spin__dots i {
  width: 14px;
  height: 14px;
}
.tl-spin__dots i:nth-child(2) {
  animation-delay: 0.15s;
}
.tl-spin__dots i:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes tl-dots {
  0%,
  80%,
  100% {
    opacity: 0.25;
    transform: scale(0.8);
  }
  40% {
    opacity: 1;
    transform: scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .tl-spin__ring {
    animation-duration: 2.4s;
  }
  .tl-spin__dots i {
    animation: none;
    opacity: 0.6;
  }
}
</style>
