<script setup lang="ts" generic="V extends TlValue">
// Фильтр-чипы над списком: «Все · Черновики · Проведённые».
//   multiple — несколько сразу (v-model массивом), иначе одно значение
//   color, size sm | md | lg, shape pill | rounded | square
//   variant (вид выбранного) soft (как в прототипе) | solid | outline
//   check — галочка у выбранного; scroll — в одну строку с прокруткой
import TlIcon from './Icon.vue'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlColor } from '../utils/tlVariant'

const props = withDefaults(
  defineProps<{
    items: TlOption<V>[]
    multiple?: boolean
    color?: TlColor
    size?: 'sm' | 'md' | 'lg'
    shape?: 'pill' | 'rounded' | 'square'
    variant?: 'soft' | 'solid' | 'outline'
    check?: boolean
    scroll?: boolean
    label?: string
  }>(),
  { color: 'brand', size: 'md', shape: 'pill', variant: 'soft' },
)

const model = defineModel<V | V[] | null>()

function isOn(v: V) {
  return props.multiple ? Array.isArray(model.value) && model.value.includes(v) : model.value === v
}

function toggle(v: V) {
  if (!props.multiple) {
    model.value = v
    return
  }
  const cur = Array.isArray(model.value) ? model.value : []
  model.value = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
}
</script>

<template>
  <div
    class="tl-chips"
    :class="[`tl-c-${color}`, `tl-chips--${size}`, `tl-chips--${shape}`, `tl-chips--${variant}`, { 'tl-chips--scroll': scroll }]"
    role="group"
    :aria-label="label"
  >
    <button
      v-for="it in items"
      :key="it.value"
      type="button"
      class="tl-chip"
      :class="{ 'tl-chip--on': isOn(it.value) }"
      :aria-pressed="isOn(it.value)"
      :disabled="it.disabled"
      @click="toggle(it.value)"
    >
      <TlIcon v-if="check && isOn(it.value)" icon="mdi-check" class="tl-chip__ic" />
      <TlIcon v-else-if="it.icon" :icon="it.icon" class="tl-chip__ic" />
      {{ it.label }}
      <span v-if="it.count !== undefined" class="tl-chip__count tl-num">{{ it.count }}</span>
    </button>
  </div>
</template>

<style scoped>
.tl-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-family: var(--tl-font);
}
.tl-chips--scroll {
  flex-wrap: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
}
.tl-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  padding: 6px 13px;
  border: 1px solid transparent;
  background: var(--tl-line-2);
  color: var(--tl-ink-2);
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.14s;
}
.tl-chips--sm .tl-chip {
  padding: 3px 10px;
  font-size: 12px;
}
.tl-chips--lg .tl-chip {
  padding: 9px 16px;
  font-size: 14px;
}
.tl-chips--pill .tl-chip {
  border-radius: var(--tl-r-pill);
}
.tl-chips--rounded .tl-chip {
  border-radius: var(--tl-r-sm);
}
.tl-chips--square .tl-chip {
  border-radius: 4px;
}
.tl-chips--outline .tl-chip {
  background: var(--tl-card);
  border-color: var(--tl-line);
}
.tl-chip:hover:not(:disabled) {
  background: var(--tl-active);
  color: var(--tl-ink);
}
.tl-chip:focus-visible {
  outline: none;
  box-shadow: var(--tl-ring);
}
.tl-chip:disabled {
  opacity: 0.45;
  cursor: default;
}
.tl-chip__ic {
  font-size: 15px;
  margin-left: -2px;
}
.tl-chip__count {
  font-size: 12px;
  font-weight: 500;
  opacity: 0.75;
}
.tl-chips--soft .tl-chip--on,
.tl-chips--soft .tl-chip--on:hover:not(:disabled) {
  background: var(--c-soft);
  border-color: var(--c-line);
  color: var(--c-ink);
}
.tl-chips--solid .tl-chip--on,
.tl-chips--solid .tl-chip--on:hover:not(:disabled) {
  background: var(--c-solid);
  border-color: var(--c-solid);
  color: var(--c-on);
}
.tl-chips--outline .tl-chip--on,
.tl-chips--outline .tl-chip--on:hover:not(:disabled) {
  background: var(--c-wash);
  border-color: var(--c-line-h);
  color: var(--c-text);
}
</style>
