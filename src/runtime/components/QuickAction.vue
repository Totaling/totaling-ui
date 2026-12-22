<script setup lang="ts">
// Крупная кнопка быстрого действия: «Внести платёж», «Поиск по семье».
//   color, variant (solid | soft | outline), size (md | lg), layout (row | stack —
//   иконка сверху, для плиток), radius, iconStyle (plain | badge — иконка в цветном квадрате),
//   hint — мелкая подпись справа («Ctrl+P»), arrow — стрелка «→» справа.
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { tlPaint } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { RouteLocationRaw } from 'vue-router'
import type { TlColor, TlRadius } from '../utils/tlVariant'

interface Props {
  title: string
  subtitle?: string
  icon?: string
  color?: TlColor
  variant?: 'solid' | 'soft' | 'outline'
  size?: 'md' | 'lg'
  layout?: 'row' | 'stack'
  radius?: TlRadius
  iconStyle?: 'plain' | 'badge'
  hint?: string
  arrow?: boolean
  to?: RouteLocationRaw
  disabled?: boolean
  /** Устаревший короткий вариант: brand solid. */
  primary?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'brand',
  variant: 'outline',
  size: 'md',
  layout: 'row',
  radius: 'md',
  iconStyle: 'plain',
})

const paint = computed(() => (props.primary ? 'solid' : props.variant))
const tag = computed(() => (props.to ? NuxtLink : 'button'))
const attrs = computed(() => (props.to ? { to: props.to } : { type: 'button', disabled: props.disabled }))
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="tl-qa"
    :class="[
      ...tlPaint(color, paint),
      `tl-rad-${radius}`,
      `tl-qa--${size}`,
      `tl-qa--${layout}`,
      `tl-qa--ic-${iconStyle}`,
      `tl-qa--${paint}`,
    ]"
  >
    <span v-if="icon" class="tl-qa__ic"><TlIcon :icon="icon" /></span>
    <span class="tl-qa__txt">
      <b>{{ title }}</b>
      <small v-if="subtitle">{{ subtitle }}</small>
    </span>
    <kbd v-if="hint" class="tl-qa__hint">{{ hint }}</kbd>
    <TlIcon v-if="arrow" icon="mdi-arrow-right" class="tl-qa__arrow" />
  </component>
</template>

<style scoped>
.tl-qa {
  flex: 1 1 0;
  min-width: 220px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
  border-width: 1px;
  border-style: solid;
  border-radius: var(--tl-box-rad);
  box-shadow: var(--tl-sh);
  font-family: var(--tl-font);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}
.tl-qa:disabled {
  opacity: 0.45;
  cursor: default;
}
.tl-qa--lg {
  padding: 20px 24px;
  gap: 16px;
}
.tl-qa--stack {
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  min-width: 160px;
}
.tl-qa__txt {
  flex: 1;
  min-width: 0;
}
.tl-qa b {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: inherit;
}
.tl-qa--lg b {
  font-size: 18px;
}
.tl-qa small {
  display: block;
  margin-top: 1px;
  font-size: 13px;
  opacity: 0.75;
}
.tl-qa.tl-c-neutral.tl-paint-outline b,
.tl-qa--outline b {
  color: var(--tl-ink);
}
.tl-qa--outline small {
  color: var(--tl-ink-3);
  opacity: 1;
}
.tl-qa__ic {
  display: grid;
  place-items: center;
  flex: none;
  font-size: 26px;
}
.tl-qa--outline .tl-qa__ic,
.tl-qa--soft .tl-qa__ic {
  color: var(--c-solid);
}
.tl-qa--ic-badge .tl-qa__ic {
  width: 44px;
  height: 44px;
  border-radius: var(--tl-r-lg);
  font-size: 24px;
  background: var(--c-soft);
}
.tl-qa--solid.tl-qa--ic-badge .tl-qa__ic {
  background: color-mix(in srgb, var(--c-on) 18%, transparent);
}
.tl-qa--soft.tl-qa--ic-badge .tl-qa__ic {
  background: var(--tl-card);
}
.tl-qa--lg.tl-qa--ic-badge .tl-qa__ic {
  width: 52px;
  height: 52px;
}
.tl-qa__hint {
  padding: 2px 7px;
  border-radius: var(--tl-r-xs);
  border: 1px solid currentColor;
  font-family: var(--tl-mono);
  font-size: 11.5px;
  opacity: 0.6;
}
.tl-qa__arrow {
  font-size: 20px;
  opacity: 0.6;
  transition:
    transform var(--tl-dur) var(--tl-ease),
    opacity var(--tl-dur) var(--tl-ease);
}
.tl-qa:hover .tl-qa__arrow {
  transform: translateX(3px);
  opacity: 1;
}
@media (max-width: 560px) {
  .tl-qa {
    flex: 1 1 100%;
  }
}
</style>
