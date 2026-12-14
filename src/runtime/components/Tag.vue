<script setup lang="ts">
// Мелкая пометка у названия: «сеть», «ЦС», «видно руководству».
// Квадратнее и тише бейджа. color, variant (soft | outline | solid), size (xs | sm), icon, upper.
import { computed } from 'vue'
import { tlPaint } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  color?: TlColor
  variant?: 'soft' | 'outline' | 'solid'
  size?: 'xs' | 'sm'
  icon?: string
  /** Заглавными буквами с разрядкой. */
  upper?: boolean
  /** Устаревшее: 'brand' | 'neutral' — то же, что color. */
  tone?: 'brand' | 'neutral'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'soft',
  size: 'sm',
})

const c = computed<TlColor>(() => props.color ?? props.tone ?? 'brand')
</script>

<template>
  <span class="tl-tag" :class="[...tlPaint(c, variant, false), `tl-tag--${size}`, { 'tl-tag--upper': upper }]">
    <TlIcon v-if="icon" :icon="icon" class="tl-tag__ic" />
    <span class="tl-tag__t"><slot /></span>
  </span>
</template>

<style scoped>
.tl-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  border-width: 1px;
  border-style: solid;
  border-radius: var(--tl-r-xs);
  font-family: var(--tl-font);
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
  vertical-align: middle;
  box-sizing: border-box;
}
/* Текст по центру по высоте: фиксированная высота + строка обрезана до глифов.
   Пометки почти всегда строчными («сеть») — центрируем по высоте строчных (ex);
   заглавными (upper) — по высоте заглавных (cap). */
.tl-tag__t {
  display: block;
  text-box: trim-both ex alphabetic;
}
.tl-tag--upper .tl-tag__t {
  text-box: trim-both cap alphabetic;
}
.tl-tag--sm {
  height: 20px;
  padding: 0 7px;
  font-size: 11px;
}
.tl-tag--xs {
  height: 16px;
  padding: 0 5px;
  font-size: 10px;
  border-radius: 4px;
}
.tl-tag--upper {
  text-transform: uppercase;
  letter-spacing: 0.07em;
}
.tl-tag__ic {
  font-size: 1.2em;
}
</style>
