<script setup lang="ts">
// Полоса выполнения: план продаж, заполненность группы, остаток на складе.
//   value 0–max; max (по умолч. 100)
//   color или auto — цвет по заполнению (в процентах):
//     обычно «чем больше, тем хуже» (склад, нагрузка): ≥ dangerAt красный, ≥ warnAt жёлтый, иначе зелёный
//       — по умолчанию warnAt 70, dangerAt 90;
//     invert — «чем больше, тем лучше» (план продаж): ≤ dangerAt красный, ≤ warnAt жёлтый, иначе зелёный
//       — по умолчанию warnAt 50, dangerAt 25.
//   size  xs 3 | sm 5 | md 8 | lg 12
//   shape pill | square
//   label — подпись слева над полосой; showValue — число справа («12 / 20» или «60 %»)
//   striped — полосатая (идёт процесс); indeterminate — бегущая (ждём ответ)
//   marker — отметка на шкале (норма, план), в единицах value
import { computed } from 'vue'
import { tlNumber } from '../utils/tlFormat'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  value?: number
  max?: number
  color?: TlColor | 'auto'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  shape?: 'pill' | 'square'
  label?: string
  showValue?: boolean | 'percent' | 'fraction'
  striped?: boolean
  indeterminate?: boolean
  marker?: number
  warnAt?: number
  dangerAt?: number
  invert?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  value: 0,
  max: 100,
  color: 'brand',
  size: 'sm',
  shape: 'pill',
})

const pct = computed(() => Math.max(0, Math.min(100, (props.value / (props.max || 1)) * 100)))

const c = computed<TlColor>(() => {
  if (props.color !== 'auto') return props.color
  const p = pct.value
  if (props.invert) {
    const warn = props.warnAt ?? 50
    const danger = props.dangerAt ?? 25
    return p <= danger ? 'red' : p <= warn ? 'amber' : 'green'
  }
  const warn = props.warnAt ?? 70
  const danger = props.dangerAt ?? 90
  return p >= danger ? 'red' : p >= warn ? 'amber' : 'green'
})

const valueText = computed(() =>
  props.showValue === 'fraction'
    ? `${tlNumber(props.value)} / ${tlNumber(props.max)}`
    : `${Math.round(pct.value)} %`,
)
</script>

<template>
  <div class="tl-prog" :class="[`tl-c-${c}`, `tl-prog--${size}`, `tl-prog--${shape}`]">
    <div v-if="label || showValue" class="tl-prog__top">
      <span v-if="label" class="tl-prog__l">{{ label }}</span>
      <span v-if="showValue" class="tl-prog__v tl-num">{{ valueText }}</span>
    </div>
    <div
      class="tl-prog__track"
      role="progressbar"
      :aria-valuemin="0"
      :aria-valuemax="max"
      :aria-valuenow="indeterminate ? undefined : value"
      :aria-label="label"
    >
      <span
        class="tl-prog__bar"
        :class="{ 'tl-prog__bar--striped': striped, 'tl-prog__bar--ind': indeterminate }"
        :style="indeterminate ? undefined : { width: `${pct}%` }"
      />
      <span v-if="marker !== undefined" class="tl-prog__marker" :style="{ left: `${(marker / (max || 1)) * 100}%` }" />
    </div>
  </div>
</template>

<style scoped>
.tl-prog {
  --hh: 5px;
  font-family: var(--tl-font);
  min-width: 80px;
}
.tl-prog--xs {
  --hh: 3px;
}
.tl-prog--md {
  --hh: 8px;
}
.tl-prog--lg {
  --hh: 12px;
}
.tl-prog__top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
  font-size: 13px;
}
.tl-prog__l {
  color: var(--tl-ink-2);
}
.tl-prog__v {
  color: var(--tl-ink);
  font-weight: 500;
}
.tl-prog__track {
  position: relative;
  height: var(--hh);
  background: var(--tl-line-2);
  overflow: visible;
}
.tl-prog--pill .tl-prog__track,
.tl-prog--pill .tl-prog__bar {
  border-radius: var(--tl-r-pill);
}
.tl-prog--square .tl-prog__track,
.tl-prog--square .tl-prog__bar {
  border-radius: 2px;
}
.tl-prog__bar {
  display: block;
  height: 100%;
  background: var(--c-solid);
  transition: width 0.3s;
}
.tl-prog__bar--striped {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.25) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.25) 50%,
    rgba(255, 255, 255, 0.25) 75%,
    transparent 75%
  );
  background-size: 14px 14px;
  animation: tl-prog-stripe 0.8s linear infinite;
}
@keyframes tl-prog-stripe {
  to {
    background-position: 14px 0;
  }
}
.tl-prog__bar--ind {
  width: 35%;
  animation: tl-prog-ind 1.2s ease-in-out infinite;
}
@keyframes tl-prog-ind {
  0% {
    margin-left: -35%;
  }
  100% {
    margin-left: 100%;
  }
}
.tl-prog__track:has(.tl-prog__bar--ind) {
  overflow: hidden;
}
.tl-prog__marker {
  position: absolute;
  top: -4px;
  bottom: -4px;
  width: 2px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--tl-ink-3);
}
@media (prefers-reduced-motion: reduce) {
  .tl-prog__bar--striped,
  .tl-prog__bar--ind {
    animation: none;
  }
}
</style>
