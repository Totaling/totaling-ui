<script setup lang="ts">
// Компактная плитка цифры: сводки склада, плитки личного дела, показатели товара.
//   surface  flat (белая с рамкой) | soft (серая подложка) | outline | tinted | solid | plain
//            (устаревший variant: card → flat, soft → soft)
//   color    цвет для tinted / solid
//   tone     цвет самого числа: default | brand | red | green | amber
//   size     sm | md | lg
//   align    left | center
//   labelCase upper (заглавными, как на складе) | normal
//   icon     иконка слева от подписи
import { computed } from 'vue'
import { tlBox } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { TlColor, TlRadius, TlSurface } from '../utils/tlVariant'

interface Props {
  label: string
  value: number | string
  sub?: string
  surface?: TlSurface
  variant?: 'card' | 'soft'
  color?: TlColor
  tone?: 'default' | 'brand' | 'red' | 'green' | 'amber'
  size?: 'sm' | 'md' | 'lg'
  align?: 'left' | 'center'
  labelCase?: 'upper' | 'normal'
  icon?: string
  radius?: TlRadius
}

const props = withDefaults(defineProps<Props>(), {
  color: 'brand',
  tone: 'default',
  size: 'md',
  align: 'left',
  radius: 'md',
})

const surf = computed<TlSurface>(() => props.surface ?? (props.variant === 'soft' ? 'soft' : 'flat'))
const upper = computed(() => (props.labelCase ? props.labelCase === 'upper' : surf.value !== 'soft'))
</script>

<template>
  <div
    class="tl-stat"
    :class="[
      ...tlBox({ surface: surf, color, radius }),
      `tl-stat--${size}`,
      `tl-stat--${align}`,
      `tl-stat--tone-${tone}`,
      { 'tl-stat--upper': upper },
    ]"
  >
    <div class="tl-stat__lbl"><TlIcon v-if="icon" :icon="icon" class="tl-stat__ic" />{{ label }}</div>
    <div class="tl-stat__val tl-num"><slot>{{ value }}</slot></div>
    <div v-if="sub" class="tl-stat__sub">{{ sub }}</div>
  </div>
</template>

<style scoped>
.tl-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 14px 16px;
  border-radius: var(--tl-box-rad);
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.tl-stat--sm {
  padding: 9px 12px;
}
.tl-stat--lg {
  padding: 18px 20px;
}
.tl-surface-plain.tl-stat {
  padding-left: 0;
  padding-right: 0;
}
.tl-stat--center {
  align-items: center;
  text-align: center;
}
.tl-stat__lbl {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-stat--upper .tl-stat__lbl {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--tl-ink-2);
}
.tl-stat__ic {
  font-size: 15px;
}
.tl-stat__val {
  margin-top: 3px;
  font-size: 22px;
  font-weight: 600;
  line-height: 1.15;
}
.tl-stat--sm .tl-stat__val {
  font-size: 17px;
}
.tl-stat--lg .tl-stat__val {
  font-size: 30px;
}
.tl-stat__sub {
  font-size: 12px;
  color: var(--tl-ink-2);
}
.tl-stat--tone-brand .tl-stat__val {
  color: var(--tl-brand-ink);
}
.tl-stat--tone-red .tl-stat__val {
  color: var(--tl-red);
}
.tl-stat--tone-green .tl-stat__val {
  color: var(--tl-green);
}
.tl-stat--tone-amber .tl-stat__val {
  color: var(--tl-amber);
}
.tl-surface-solid .tl-stat__val {
  color: var(--c-on);
}
</style>
