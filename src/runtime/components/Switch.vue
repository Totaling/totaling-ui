<script setup lang="ts">
// Переключатель вкл/выкл: «Показывать уволенных», «Уведомлять по SMS».
// color, size sm | md | lg, labelPosition right | left (подпись слева, переключатель
// прижат вправо — для строк настроек), description, disabled, loading.
import TlSpinner from './Spinner.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  label?: string
  description?: string
  color?: TlColor
  size?: 'sm' | 'md' | 'lg'
  labelPosition?: 'right' | 'left'
  disabled?: boolean
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  color: 'brand',
  size: 'md',
  labelPosition: 'right',
})

const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label
    class="tl-sw"
    :class="[`tl-c-${color}`, `tl-sw--${size}`, `tl-sw--label-${labelPosition}`, { 'tl-sw--off': disabled }]"
  >
    <input v-model="model" type="checkbox" role="switch" :disabled="disabled || loading" />
    <span class="tl-sw__track" aria-hidden="true">
      <span class="tl-sw__thumb">
        <TlSpinner v-if="loading" :size="10" color="current" />
      </span>
    </span>
    <span v-if="label || description" class="tl-sw__txt">
      <span class="tl-sw__l">{{ label }}</span>
      <span v-if="description" class="tl-sw__d">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.tl-sw {
  --w: 36px;
  --hh: 20px;
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  font-family: var(--tl-font);
  font-size: 14.5px;
  color: var(--tl-ink);
  cursor: pointer;
}
.tl-sw--sm {
  --w: 28px;
  --hh: 16px;
  font-size: 13px;
  gap: 8px;
}
.tl-sw--lg {
  --w: 46px;
  --hh: 26px;
  font-size: 16px;
  gap: 12px;
}
.tl-sw--label-left {
  display: flex;
  flex-direction: row-reverse;
  justify-content: space-between;
}
.tl-sw input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.tl-sw__track {
  position: relative;
  flex: none;
  width: var(--w);
  height: var(--hh);
  margin-top: 1px;
  border-radius: var(--tl-r-pill);
  background: var(--tl-line-strong);
  transition: background 0.15s;
}
.tl-sw__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  display: grid;
  place-items: center;
  width: calc(var(--hh) - 4px);
  height: calc(var(--hh) - 4px);
  border-radius: 50%;
  background: var(--tl-card);
  color: var(--c-solid);
  box-shadow: var(--tl-sh-raise);
  transition: transform 0.15s;
}
.tl-sw input:checked + .tl-sw__track {
  background: var(--c-solid);
}
.tl-sw input:checked + .tl-sw__track .tl-sw__thumb {
  transform: translateX(calc(var(--w) - var(--hh)));
}
.tl-sw input:focus-visible + .tl-sw__track {
  outline: none;
  box-shadow: var(--tl-ring);
}
.tl-sw__txt {
  min-width: 0;
}
.tl-sw__l {
  display: block;
}
.tl-sw__d {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-sw--off {
  opacity: 0.5;
  cursor: not-allowed;
}
@media (prefers-reduced-motion: reduce) {
  .tl-sw__track,
  .tl-sw__thumb {
    transition: none;
  }
}
</style>
