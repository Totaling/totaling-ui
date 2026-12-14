<script setup lang="ts">
// Флажок с подписью. color (цвет галочки), size sm | md | lg,
// description — серый текст под подписью, indeterminate — «частично»,
// boxed — флажок в рамке-карточке (для списка согласий и чек-листов).
import type { TlColor } from '../utils/tlVariant'

interface Props {
  label: string
  description?: string
  disabled?: boolean
  color?: TlColor
  size?: 'sm' | 'md' | 'lg'
  indeterminate?: boolean
  boxed?: boolean
}

withDefaults(defineProps<Props>(), {
  color: 'brand',
  size: 'md',
})
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label
    class="tl-check"
    :class="[`tl-c-${color}`, `tl-check--${size}`, { 'tl-check--off': disabled, 'tl-check--boxed': boxed, 'tl-check--on': model }]"
  >
    <input v-model="model" type="checkbox" :disabled="disabled" :indeterminate="indeterminate" />
    <span>
      <span class="tl-check__l">{{ label }}</span>
      <span v-if="description" class="tl-check__d">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.tl-check {
  display: inline-flex;
  align-items: flex-start;
  gap: 9px;
  font-family: var(--tl-font);
  font-size: 14.5px;
  color: var(--tl-ink);
  cursor: pointer;
}
.tl-check input {
  flex: none;
  width: 17px;
  height: 17px;
  margin: 2px 0 0;
  accent-color: var(--c-solid);
  cursor: pointer;
}
.tl-check--sm {
  font-size: 13px;
  gap: 7px;
}
.tl-check--sm input {
  width: 14px;
  height: 14px;
}
.tl-check--lg {
  font-size: 16px;
  gap: 11px;
}
.tl-check--lg input {
  width: 20px;
  height: 20px;
  margin-top: 1px;
}
.tl-check__l {
  display: block;
}
.tl-check__d {
  display: block;
  margin-top: 2px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-check--boxed {
  display: flex;
  padding: 11px 14px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r-md);
  background: var(--tl-card);
  transition: 0.12s;
}
.tl-check--boxed:hover {
  border-color: var(--tl-line-strong);
}
.tl-check--boxed.tl-check--on {
  border-color: var(--c-line-h);
  background: var(--c-wash);
}
.tl-check--off {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
