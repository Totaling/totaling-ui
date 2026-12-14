<script setup lang="ts">
// Квадратная (или круглая) кнопка с иконкой: стрелки дня, закрыть, «+», «⋯».
// Варианты те же, что у TlButton: color, variant, size (xs–lg), shape (+ circle).
// `dot` — точка-индикатор в углу (есть новое), `label` — обязательная подпись.
import { tlPaint, tlControl } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import TlSpinner from './Spinner.vue'
import type { TlColor, TlPaint, TlShape, TlSize } from '../utils/tlVariant'

interface Props {
  icon: string
  label: string
  color?: TlColor
  variant?: Exclude<TlPaint, 'link'>
  size?: TlSize
  shape?: TlShape
  disabled?: boolean
  loading?: boolean
  /** Цвет точки-индикатора в углу. */
  dot?: TlColor
  /** Нажатое состояние (переключатель вида, «закреплено»). */
  pressed?: boolean
}

withDefaults(defineProps<Props>(), {
  color: 'neutral',
  variant: 'outline',
  size: 'md',
  shape: 'default',
})
</script>

<template>
  <button
    type="button"
    class="tl-ibtn"
    :class="[...tlPaint(color, pressed ? 'soft' : variant), ...tlControl(size, shape)]"
    :aria-label="label"
    :aria-pressed="pressed ?? undefined"
    :title="label"
    :disabled="disabled || loading"
  >
    <TlSpinner v-if="loading" :size="14" color="current" />
    <TlIcon v-else :icon="icon" />
    <span v-if="dot" class="tl-ibtn__dot" :class="`tl-c-${dot}`" />
  </button>
</template>

<style scoped>
.tl-ibtn {
  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--tl-h);
  height: var(--tl-h);
  padding: 0;
  border-width: 1px;
  border-style: solid;
  border-radius: var(--tl-rad);
  /* глиф MDI = 1.2 × (иконка размера + 2px): md 38px → бокс 24px, видимая часть ~20px.
     У v-icon было 1.5em — иконка распирала кнопку. */
  font-size: calc(var(--tl-ic) + 2px);
  --tl-icon-size: 1.2em;
  cursor: pointer;
}
.tl-ibtn:disabled {
  opacity: 0.4;
  cursor: default;
}
.tl-ibtn.tl-c-neutral.tl-paint-outline,
.tl-ibtn.tl-c-neutral.tl-paint-ghost {
  color: var(--tl-ink-2);
}
.tl-ibtn.tl-c-neutral.tl-paint-outline:hover:not(:disabled),
.tl-ibtn.tl-c-neutral.tl-paint-ghost:hover:not(:disabled) {
  color: var(--tl-ink);
  background: var(--tl-active);
}
.tl-ibtn__dot {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c-solid);
  box-shadow: 0 0 0 2px var(--tl-card);
  pointer-events: none;
}
</style>
