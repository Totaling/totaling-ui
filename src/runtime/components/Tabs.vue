<script setup lang="ts" generic="V extends TlValue">
// Вкладки раздела: «Остатки · Документы · Товары».
//   variant pill (залитая «таблетка», как в прототипе) | soft (светлая подложка)
//           | underline (подчёркивание) | boxed (вкладки внутри общей плашки)
//   color, size sm | md | lg, block — растянуть на всю ширину поровну
// У пункта: icon, count (число), note (пометка), disabled.
import TlIcon from './Icon.vue'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlColor } from '../utils/tlVariant'

withDefaults(
  defineProps<{
    items: TlOption<V>[]
    variant?: 'pill' | 'soft' | 'underline' | 'boxed'
    color?: TlColor
    size?: 'sm' | 'md' | 'lg'
    block?: boolean
    label?: string
  }>(),
  { variant: 'pill', color: 'brand', size: 'md' },
)

const model = defineModel<V>()
</script>

<template>
  <div class="tl-tabs-wrap" :class="{ 'tl-tabs-wrap--block': block }">
    <div
      class="tl-tabs"
      :class="[`tl-c-${color}`, `tl-tabs--${variant}`, `tl-tabs--${size}`, { 'tl-tabs--block': block }]"
      role="tablist"
      :aria-label="label"
    >
      <button
        v-for="it in items"
        :key="it.value"
        type="button"
        role="tab"
        class="tl-tab"
        :class="{ 'tl-tab--on': model === it.value }"
        :aria-selected="model === it.value"
        :disabled="it.disabled"
        @click="model = it.value"
      >
        <TlIcon v-if="it.icon" :icon="it.icon" class="tl-tab__ic" />
        {{ it.label }}
        <span v-if="it.count !== undefined" class="tl-tab__count tl-num">{{ it.count }}</span>
        <span v-if="it.note" class="tl-tab__note">{{ it.note }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.tl-tabs-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.tl-tabs {
  display: inline-flex;
  gap: 6px;
  flex-wrap: wrap;
  font-family: var(--tl-font);
}
.tl-tabs--block {
  display: flex;
  flex-wrap: nowrap;
}
.tl-tabs--block .tl-tab {
  flex: 1;
  justify-content: center;
}
.tl-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--tl-ink-2);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: 0.14s;
}
.tl-tabs--sm .tl-tab {
  padding: 5px 11px;
  font-size: 13px;
}
.tl-tabs--lg .tl-tab {
  padding: 11px 18px;
  font-size: 15px;
}
.tl-tab:focus-visible {
  outline: none;
  box-shadow: var(--tl-ring);
}
.tl-tab:disabled {
  opacity: 0.45;
  cursor: default;
}
.tl-tab__ic {
  font-size: 17px;
}
.tl-tab__count {
  font-size: 12.5px;
  opacity: 0.7;
}
.tl-tab__note {
  padding: 1px 6px;
  border-radius: var(--tl-r-xs);
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 11px;
}

/* pill — как в прототипе */
.tl-tabs--pill .tl-tab {
  border-color: var(--tl-line);
  border-radius: var(--tl-r-pill);
  background: var(--tl-card);
}
.tl-tabs--pill .tl-tab:hover:not(:disabled) {
  border-color: var(--tl-line-strong);
  color: var(--tl-ink);
}
.tl-tabs--pill .tl-tab--on,
.tl-tabs--pill .tl-tab--on:hover:not(:disabled) {
  background: var(--c-solid);
  border-color: var(--c-solid);
  color: var(--c-on);
}
.tl-tabs--pill .tl-tab--on .tl-tab__note {
  background: color-mix(in srgb, var(--c-on) 22%, transparent);
  color: var(--c-on);
}

/* soft — светлее */
.tl-tabs--soft .tl-tab {
  border-radius: var(--tl-r-pill);
}
.tl-tabs--soft .tl-tab:hover:not(:disabled) {
  background: var(--tl-soft);
  color: var(--tl-ink);
}
.tl-tabs--soft .tl-tab--on,
.tl-tabs--soft .tl-tab--on:hover:not(:disabled) {
  background: var(--c-soft);
  color: var(--c-ink);
}

/* underline — как вкладки листа склада */
.tl-tabs--underline {
  gap: 2px;
  border-bottom: 1px solid var(--tl-line);
}
.tl-tabs--underline .tl-tab {
  margin-bottom: -1px;
  border-width: 0 0 3px;
  border-radius: var(--tl-r-sm) var(--tl-r-sm) 0 0;
  font-weight: 600;
}
.tl-tabs--underline .tl-tab:hover:not(:disabled) {
  background: var(--tl-line-2);
  color: var(--tl-ink);
}
.tl-tabs--underline .tl-tab--on,
.tl-tabs--underline .tl-tab--on:hover:not(:disabled) {
  border-bottom-color: var(--c-solid);
  color: var(--c-ink);
  background: transparent;
}

/* boxed — вкладки на общей серой плашке */
.tl-tabs--boxed {
  gap: 3px;
  padding: 3px;
  border-radius: var(--tl-r-lg);
  background: var(--tl-soft);
}
.tl-tabs--boxed .tl-tab {
  border-radius: var(--tl-r-sm);
}
.tl-tabs--boxed .tl-tab:hover:not(:disabled) {
  color: var(--tl-ink);
}
.tl-tabs--boxed .tl-tab--on,
.tl-tabs--boxed .tl-tab--on:hover:not(:disabled) {
  background: var(--tl-card);
  color: var(--c-ink);
  box-shadow: var(--tl-sh-raise);
}
</style>
