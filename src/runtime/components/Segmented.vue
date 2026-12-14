<script setup lang="ts" generic="V extends TlValue">
// Сегментный переключатель: «Наличные | Карта», «День | Неделя | Месяц».
//   variant separate (отдельные кнопки, как в прототипе) | joined (слитная группа)
//           | track (на серой дорожке, выбранный — белый)
//   color, size xs–lg, shape default | square | pill
//   fill    solid (по умолч.) | soft — заливка выбранного
//   block   на всю ширину (по умолч. да)
// У пункта: icon, description (мелко под подписью), disabled.
import { tlControl } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlColor, TlShape, TlSize } from '../utils/tlVariant'

withDefaults(
  defineProps<{
    items: TlOption<V>[]
    variant?: 'separate' | 'joined' | 'track'
    color?: TlColor
    size?: TlSize
    shape?: Exclude<TlShape, 'circle'>
    fill?: 'solid' | 'soft'
    block?: boolean
    label?: string
  }>(),
  { variant: 'separate', color: 'brand', size: 'lg', shape: 'default', fill: 'solid', block: true },
)

const model = defineModel<V>()
</script>

<template>
  <div
    class="tl-seg"
    :class="[
      `tl-c-${color}`,
      ...tlControl(size, shape),
      `tl-seg--${variant}`,
      `tl-seg--${fill}`,
      { 'tl-seg--block': block },
    ]"
    role="radiogroup"
    :aria-label="label"
    :style="block ? { gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` } : undefined"
  >
    <button
      v-for="it in items"
      :key="it.value"
      type="button"
      role="radio"
      class="tl-seg__b"
      :class="{ 'tl-seg__b--on': model === it.value }"
      :aria-checked="model === it.value"
      :disabled="it.disabled"
      @click="model = it.value"
    >
      <span class="tl-seg__main">
        <TlIcon v-if="it.icon" :icon="it.icon" class="tl-seg__ic" />
        {{ it.label }}
      </span>
      <small v-if="it.description">{{ it.description }}</small>
    </button>
  </div>
</template>

<style scoped>
.tl-seg {
  display: inline-flex;
  gap: 8px;
  font-family: var(--tl-font);
}
.tl-seg--block {
  display: grid;
}
.tl-seg__b {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: var(--tl-h);
  padding: 4px var(--tl-px);
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-rad);
  background: var(--tl-card);
  color: var(--tl-ink-2);
  font-family: inherit;
  font-size: var(--tl-fs);
  font-weight: 500;
  cursor: pointer;
  transition: 0.14s;
}
.tl-seg__main {
  display: inline-flex;
  align-items: center;
  gap: var(--tl-gi);
}
.tl-seg__ic {
  font-size: var(--tl-ic);
}
.tl-seg__b small {
  font-size: 11.5px;
  font-weight: 400;
  opacity: 0.75;
}
.tl-seg__b:hover:not(:disabled) {
  border-color: var(--tl-line-strong);
  color: var(--tl-ink);
}
.tl-seg__b:focus-visible {
  outline: none;
  box-shadow: var(--tl-ring);
  position: relative;
  z-index: 1;
}
.tl-seg__b:disabled {
  opacity: 0.45;
  cursor: default;
}

.tl-seg--solid .tl-seg__b--on,
.tl-seg--solid .tl-seg__b--on:hover:not(:disabled) {
  background: var(--c-solid);
  border-color: var(--c-solid);
  color: var(--c-on);
}
.tl-seg--soft .tl-seg__b--on,
.tl-seg--soft .tl-seg__b--on:hover:not(:disabled) {
  background: var(--c-soft);
  border-color: var(--c-line-h);
  color: var(--c-ink);
}

/* joined — кнопки слиты в одну группу */
.tl-seg--joined {
  gap: 0;
}
.tl-seg--joined .tl-seg__b {
  border-radius: 0;
  margin-left: -1px;
}
.tl-seg--joined .tl-seg__b:first-child {
  margin-left: 0;
  border-top-left-radius: var(--tl-rad);
  border-bottom-left-radius: var(--tl-rad);
}
.tl-seg--joined .tl-seg__b:last-child {
  border-top-right-radius: var(--tl-rad);
  border-bottom-right-radius: var(--tl-rad);
}
.tl-seg--joined .tl-seg__b--on {
  position: relative;
  z-index: 1;
}

/* track — серая дорожка, выбранный сегмент белый */
.tl-seg--track {
  gap: 3px;
  padding: 3px;
  border-radius: calc(var(--tl-rad) + 3px);
  background: var(--tl-soft);
}
.tl-seg--track .tl-seg__b {
  min-height: calc(var(--tl-h) - 6px);
  border-color: transparent;
  background: transparent;
}
.tl-seg--track .tl-seg__b--on,
.tl-seg--track .tl-seg__b--on:hover:not(:disabled) {
  background: var(--tl-card);
  border-color: transparent;
  color: var(--c-ink);
  box-shadow: var(--tl-sh-raise);
}
.tl-seg--track.tl-seg--solid .tl-seg__b--on,
.tl-seg--track.tl-seg--solid .tl-seg__b--on:hover:not(:disabled) {
  background: var(--c-solid);
  color: var(--c-on);
}

@media (max-width: 420px) {
  .tl-seg--separate.tl-seg--block {
    grid-template-columns: minmax(0, 1fr) !important;
  }
}
</style>
