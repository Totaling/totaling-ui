<script setup lang="ts">
// Плитка показателя: подпись, крупное число, подстрочник.
//   surface  card | flat | soft | tinted | solid | outline        (по умолч. card)
//   color    цвет для tinted / solid / иконки
//   size     sm (компактная, 96px) | md (как в прототипе, 126px) | lg (герой-плитка)
//   align    left | center
//   icon     иконка в цветном квадрате справа сверху
//   trend    { value: '+12%', dir: 'up' | 'down' | 'flat', good?: boolean } — динамика
//   progress 0–100 — полоска выполнения внизу (план продаж, заполненность групп)
//   hot — тревога (красная тинт-плитка), warn — только число красным
//   addLabel — кнопка «+» при наведении (событие add); elevation, radius
//   loading — скелетон вместо числа
//
// Слоты: value, sub.
import { computed } from 'vue'
import { tlBox } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import TlIconButton from './IconButton.vue'
import type { TlColor, TlElevation, TlRadius, TlSurface } from '../utils/tlVariant'

interface Trend {
  value: string
  dir: 'up' | 'down' | 'flat'
  /** Хорошо ли это изменение. По умолчанию рост — хорошо. */
  good?: boolean
}

interface Props {
  label: string
  value?: number | string
  sub?: string
  surface?: TlSurface
  color?: TlColor
  size?: 'sm' | 'md' | 'lg'
  align?: 'left' | 'center'
  icon?: string
  trend?: Trend
  progress?: number
  hot?: boolean
  warn?: boolean
  addLabel?: string
  elevation?: TlElevation
  radius?: TlRadius
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  surface: 'card',
  color: 'brand',
  size: 'md',
  align: 'left',
  radius: 'md',
})
defineEmits<{ add: [] }>()

const surf = computed<TlSurface>(() => (props.hot ? 'tinted' : props.surface))
const col = computed<TlColor>(() => (props.hot ? 'red' : props.color))

const trendGood = computed(() => {
  if (!props.trend || props.trend.dir === 'flat') return null
  return props.trend.good ?? props.trend.dir === 'up'
})
const trendIcon = computed(() =>
  props.trend?.dir === 'up' ? 'mdi-arrow-top-right' : props.trend?.dir === 'down' ? 'mdi-arrow-bottom-right' : 'mdi-arrow-right',
)
</script>

<template>
  <div
    class="tl-kpi"
    :class="[
      ...tlBox({ surface: surf, color: col, elevation, radius }),
      `tl-kpi--${size}`,
      `tl-kpi--${align}`,
      { 'tl-kpi--hot': hot, 'tl-kpi--act': addLabel },
    ]"
  >
    <div class="tl-kpi__top">
      <div class="tl-kpi__lab">{{ label }}</div>
      <TlIconButton
        v-if="addLabel"
        icon="mdi-plus"
        :label="addLabel"
        size="xs"
        color="brand"
        class="tl-kpi__plus"
        @click="$emit('add')"
      />
      <span v-if="icon" class="tl-kpi__ic"><TlIcon :icon="icon" /></span>
    </div>

    <div class="tl-kpi__val tl-num" :class="{ 'tl-kpi__val--warn': warn }">
      <span v-if="loading" class="tl-kpi__skel" />
      <slot v-else name="value">{{ value }}</slot>
    </div>

    <div v-if="sub || $slots.sub || trend" class="tl-kpi__sub">
      <span
        v-if="trend"
        class="tl-kpi__trend"
        :class="trendGood === null ? 'tl-kpi__trend--flat' : trendGood ? 'tl-kpi__trend--good' : 'tl-kpi__trend--bad'"
      >
        <TlIcon :icon="trendIcon" />{{ trend.value }}
      </span>
      <slot name="sub">{{ sub }}</slot>
    </div>

    <div v-if="progress !== undefined" class="tl-kpi__bar">
      <span :style="{ width: `${Math.max(0, Math.min(100, progress))}%` }" />
    </div>
  </div>
</template>

<style scoped>
.tl-kpi {
  display: flex;
  flex-direction: column;
  min-height: 126px;
  padding: 18px 20px;
  border-radius: var(--tl-box-rad);
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.tl-kpi--sm {
  min-height: 96px;
  padding: 14px 16px;
}
.tl-kpi--lg {
  min-height: 168px;
  padding: 24px 26px;
}
.tl-kpi--center {
  align-items: center;
  text-align: center;
}
.tl-kpi__top {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  min-height: 24px;
}
.tl-kpi--center .tl-kpi__top {
  justify-content: center;
}
.tl-kpi__lab {
  flex: 1;
  font-size: 13px;
  font-weight: 500;
  color: var(--tl-ink-3);
}
.tl-kpi--lg .tl-kpi__lab {
  font-size: 14.5px;
}
.tl-kpi__ic {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  margin: -4px -4px 0 0;
  border-radius: var(--tl-r-md);
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 19px;
}
.tl-surface-solid .tl-kpi__ic {
  background: color-mix(in srgb, var(--c-on) 18%, transparent);
  color: var(--c-on);
}
.tl-kpi--sm .tl-kpi__ic {
  width: 28px;
  height: 28px;
  font-size: 16px;
}
.tl-kpi--lg .tl-kpi__ic {
  width: 44px;
  height: 44px;
  font-size: 24px;
}
.tl-kpi .tl-kpi__plus {
  opacity: 0;
}
.tl-kpi--act:hover .tl-kpi__plus,
.tl-kpi--act:focus-within .tl-kpi__plus {
  opacity: 1;
}
@media (hover: none) {
  .tl-kpi .tl-kpi__plus {
    opacity: 1;
  }
}
.tl-kpi__val {
  margin-top: 8px;
  font-size: 29px;
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.03em;
}
.tl-kpi--sm .tl-kpi__val {
  margin-top: 4px;
  font-size: 22px;
}
.tl-kpi--lg .tl-kpi__val {
  margin-top: 12px;
  font-size: 42px;
}
.tl-kpi__val--warn,
.tl-kpi--hot .tl-kpi__val {
  color: var(--tl-red);
}
.tl-kpi__skel {
  display: inline-block;
  width: 60%;
  height: 0.9em;
  border-radius: var(--tl-r-xs);
  background: linear-gradient(90deg, var(--tl-line-2), var(--tl-line), var(--tl-line-2));
  background-size: 200% 100%;
  animation: tl-kpi-skel 1.2s linear infinite;
}
@keyframes tl-kpi-skel {
  to {
    background-position: -200% 0;
  }
}
.tl-kpi__sub {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-top: auto;
  padding-top: 10px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-kpi--center .tl-kpi__sub {
  justify-content: center;
}
.tl-kpi__sub :deep(b) {
  font-family: var(--tl-mono);
  font-weight: 600;
  color: var(--tl-ink-2);
}
.tl-kpi__sub :deep(.up) {
  color: var(--tl-green);
  font-weight: 500;
}
.tl-kpi__sub :deep(.down) {
  color: var(--tl-red);
  font-weight: 500;
}
.tl-kpi__trend {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  padding: 1px 7px 1px 4px;
  border-radius: var(--tl-r-pill);
  font-family: var(--tl-mono);
  font-size: 12.5px;
  font-weight: 600;
}
.tl-kpi__trend .tl-icon {
  font-size: 15px;
}
.tl-kpi__trend--good {
  background: var(--tl-green-bg);
  color: var(--tl-green);
}
.tl-kpi__trend--bad {
  background: var(--tl-red-bg);
  color: var(--tl-red);
}
.tl-kpi__trend--flat {
  background: var(--tl-soft);
  color: var(--tl-ink-2);
}
.tl-kpi__bar {
  width: 100%;
  height: 5px;
  margin-top: 12px;
  border-radius: 3px;
  background: var(--tl-line-2);
  overflow: hidden;
}
.tl-kpi__bar span {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: var(--c-solid);
}
.tl-surface-solid .tl-kpi__bar span {
  background: var(--tl-card);
}
</style>
