<script setup lang="ts">
// Кнопка. Варианты:
//   color   brand | neutral | dark | green | amber | red | blue        (по умолч. neutral)
//   variant solid | soft | outline | ghost | link                      (по умолч. outline)
//   size    xs 28 | sm 32 | md 38 | lg 44                              (по умолч. md)
//   shape   default | square | pill
//   block   на всю ширину; align — расположение содержимого внутри
//   icon / iconEnd — иконки mdi; loading; disabled; to / href — ссылка
//
// Соответствие прототипу: .btn = neutral outline, .btn-pri = brand solid,
// .btn-quiet = neutral ghost, .btn-dark = dark solid, .btn-danger = red outline.
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { tlPaint, tlControl } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import TlSpinner from './Spinner.vue'
import type { RouteLocationRaw } from 'vue-router'
import type { TlColor, TlPaint, TlShape, TlSize } from '../utils/tlVariant'

interface Props {
  color?: TlColor
  variant?: TlPaint
  size?: TlSize
  shape?: Exclude<TlShape, 'circle'>
  icon?: string
  iconEnd?: string
  to?: RouteLocationRaw
  href?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  align?: 'center' | 'start' | 'between'
  /** Жирнее обычного: для главного действия экрана. */
  strong?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'neutral',
  variant: 'outline',
  size: 'md',
  shape: 'default',
  type: 'button',
  align: 'center',
})

const tag = computed(() => {
  if (props.to) return NuxtLink
  if (props.href) return 'a'
  return 'button'
})

const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href }
  return { type: props.type, disabled: props.disabled || props.loading }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="tl-btn"
    :class="[
      ...tlPaint(color, variant),
      ...tlControl(size, shape),
      `tl-btn--${align}`,
      { 'tl-btn--block': block, 'tl-btn--strong': strong },
    ]"
    :aria-busy="loading || undefined"
  >
    <TlSpinner v-if="loading" :size="14" color="current" />
    <TlIcon v-else-if="icon" :icon="icon" class="tl-btn__ic" />
    <span v-if="$slots.default" class="tl-btn__label"><slot /></span>
    <TlIcon v-if="iconEnd" :icon="iconEnd" class="tl-btn__ic" />
  </component>
</template>

<style scoped>
.tl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--tl-gi);
  min-height: var(--tl-h);
  padding: 0 var(--tl-px);
  border-width: 1px;
  border-style: solid;
  border-radius: var(--tl-rad);
  font-family: var(--tl-font);
  font-size: var(--tl-fs);
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
}
.tl-btn:disabled {
  opacity: 0.45;
  cursor: default;
}
.tl-btn--strong {
  font-weight: 600;
}
.tl-btn--block {
  display: flex;
  width: 100%;
}
.tl-btn--start {
  justify-content: flex-start;
}
.tl-btn--between {
  justify-content: space-between;
}
.tl-btn--between .tl-btn__label {
  flex: 1;
  text-align: left;
}
/* иконка: бокс глифа = размер иконки + 2px (видимая часть MDI ~5/6 бокса) */
.tl-btn__ic {
  font-size: calc(var(--tl-ic) + 2px);
  margin-inline: -1px;
}
/* у тихой кнопки нейтрального цвета подпись приглушена, при наведении — основным цветом, как в прототипе */
.tl-btn.tl-c-neutral.tl-paint-ghost {
  color: var(--tl-ink-2);
}
.tl-btn.tl-c-neutral.tl-paint-ghost:hover:not(:disabled) {
  color: var(--tl-ink);
}
</style>
