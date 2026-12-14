<script setup lang="ts">
// Бейдж статуса: «Работает», «Черновик», «В пути».
//   color   brand | neutral | dark | green | amber | red | blue   (по умолч. neutral)
//   variant solid | soft | outline                                 (по умолч. soft)
//   size    xs | sm | md | lg                                       (по умолч. md)
//   shape   pill | rounded | square                                 (по умолч. pill)
//   dot — точка цвета текста слева, icon — иконка mdi слева,
//   closable — крестик (событие close), strike — зачёркнуто, mono — моноширинный.
import { tlPaint } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  color?: TlColor
  variant?: 'solid' | 'soft' | 'outline'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  shape?: 'pill' | 'rounded' | 'square'
  dot?: boolean
  icon?: string
  closable?: boolean
  strike?: boolean
  mono?: boolean
}

withDefaults(defineProps<Props>(), {
  color: 'neutral',
  variant: 'soft',
  size: 'md',
  shape: 'pill',
})

defineEmits<{ close: [] }>()
</script>

<template>
  <span
    class="tl-badge"
    :class="[
      ...tlPaint(color, variant, false),
      `tl-badge--${size}`,
      `tl-badge--${shape}`,
      { 'tl-badge--dot': dot, 'tl-badge--strike': strike, 'tl-num': mono },
    ]"
  >
    <TlIcon v-if="icon" :icon="icon" class="tl-badge__ic" />
    <span class="tl-badge__t"><slot /></span>
    <button v-if="closable" type="button" class="tl-badge__x" aria-label="Убрать" @click="$emit('close')">
      <TlIcon icon="mdi-close" class="tl-badge__xi" />
    </button>
  </span>
</template>

<style scoped>
.tl-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-width: 1px;
  border-style: solid;
  font-family: var(--tl-font);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  vertical-align: middle;
  box-sizing: border-box;
}
/* Текст по центру по высоте: целая высота бейджа + строка обрезана до заглавных
   и базовой линии. Дробные высоты давали сдвиг на пиксель из-за округления. */
.tl-badge__t {
  display: block;
  text-box: trim-both cap alphabetic;
}
.tl-badge.tl-num {
  font-family: var(--tl-mono);
}
.tl-badge--xs {
  --tl-badge-x: 14px;
  --tl-badge-xi: 12px;
  height: 18px;
  padding: 0 6px;
  font-size: 11px;
  font-weight: 600;
  gap: 4px;
}
.tl-badge--sm {
  --tl-badge-x: 16px;
  --tl-badge-xi: 14px;
  height: 20px;
  padding: 0 8px;
  font-size: 12px;
  font-weight: 600;
}
.tl-badge--md {
  --tl-badge-x: 18px;
  --tl-badge-xi: 16px;
  height: 24px;
  padding: 0 10px;
  font-size: 13px;
}
.tl-badge--lg {
  --tl-badge-x: 20px;
  --tl-badge-xi: 16px;
  height: 28px;
  padding: 0 13px;
  font-size: 14px;
  gap: 7px;
}
.tl-badge--pill {
  border-radius: var(--tl-r-pill);
}
.tl-badge--rounded {
  border-radius: var(--tl-r-xs);
}
.tl-badge--square {
  border-radius: 4px;
}
.tl-badge--dot::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.tl-badge--lg.tl-badge--dot::before {
  width: 7px;
  height: 7px;
}
.tl-badge--strike {
  text-decoration: line-through;
}
.tl-badge__ic {
  font-size: round(1.15em, 1px);
  margin-left: -2px;
}
.tl-badge__x {
  display: inline-grid;
  place-items: center;
  margin: 0 -4px 0 0;
  padding: 0;
  flex: none;
  width: var(--tl-badge-x);
  height: var(--tl-badge-x);
  border: none;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: 1em;
  cursor: pointer;
  opacity: 0.7;
}
/* целые размеры кружка и иконки: крестик ровно по центру */
.tl-badge__xi {
  font-size: var(--tl-badge-xi);
}
.tl-badge__x:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 10%, transparent);
}
/* нейтральный outline — серый текст, как .sb-out прототипа */
.tl-badge.tl-c-neutral.tl-paint-outline {
  color: var(--tl-ink-2);
}
</style>
