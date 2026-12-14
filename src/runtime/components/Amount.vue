<script setup lang="ts">
// Денежная сумма моноширинным шрифтом.
//   tone    default | auto (по знаку: приход зелёный, расход красный, ноль серый)
//           | credit | debit | brand | muted | amber
//   size    xs 12 | sm 13 | md 15 | lg 19 | xl 29
//   weight  regular | medium | semibold | bold
//   signed  — «+» у положительных; currency — знак валюты ('' — без него)
//   hideable — сумма закрыта «••••», открывается кликом и через autoHideMs закрывается
//   chip    — сумма на цветной подложке тона
import { ref, computed, onBeforeUnmount } from 'vue'
import { tlMoney } from '../utils/tlFormat'
interface Props {
  value: number | null | undefined
  currency?: string
  tone?: 'default' | 'auto' | 'credit' | 'debit' | 'brand' | 'muted' | 'amber'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  weight?: 'regular' | 'medium' | 'semibold' | 'bold'
  signed?: boolean
  hideable?: boolean
  autoHideMs?: number
  chip?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  currency: '₴',
  tone: 'default',
  autoHideMs: 10000,
  size: 'md',
  weight: 'medium',
})

const hidden = ref(props.hideable)
let timer: ReturnType<typeof setTimeout> | undefined

function toggle() {
  if (!props.hideable) return
  hidden.value = !hidden.value
  clearTimeout(timer)
  if (!hidden.value && props.autoHideMs > 0) {
    timer = setTimeout(() => (hidden.value = true), props.autoHideMs)
  }
}

onBeforeUnmount(() => clearTimeout(timer))

const text = computed(() => {
  const s = tlMoney(props.value, props.currency)
  return props.signed && (props.value ?? 0) > 0 ? `+${s}` : s
})

const tone = computed(() => {
  if (props.tone !== 'auto') return props.tone
  const v = props.value ?? 0
  return v > 0 ? 'credit' : v < 0 ? 'debit' : 'muted'
})

const toneColor = { default: 'neutral', credit: 'green', debit: 'red', brand: 'brand', muted: 'neutral', amber: 'amber' } as const

const cls = computed(() => [
  'tl-amt',
  'tl-num',
  `tl-c-${toneColor[tone.value]}`,
  `tl-amt--${tone.value}`,
  `tl-amt--${props.size}`,
  `tl-amt--w-${props.weight}`,
  { 'tl-amt--chip': props.chip, 'tl-amt--hid': props.hideable && hidden.value },
])
</script>

<template>
  <button
    v-if="hideable"
    type="button"
    class="tl-amt--btn"
    :class="cls"
    :aria-label="hidden ? 'Показать сумму' : 'Скрыть сумму'"
    @click="toggle"
  >
    {{ hidden ? '•••• ' + currency : text }}
  </button>
  <span v-else :class="cls">{{ text }}</span>
</template>

<style scoped>
.tl-amt {
  white-space: nowrap;
  color: var(--c-text);
}
.tl-amt--default {
  color: var(--tl-ink);
}
.tl-amt--muted {
  color: var(--tl-ink-3);
}
.tl-amt--btn {
  padding: 0;
  border: none;
  border-radius: var(--tl-r-xs);
  background: none;
  font-family: var(--tl-mono);
  cursor: pointer;
  transition: color 0.15s;
}
.tl-amt--hid {
  color: var(--tl-ink-3) !important;
}
.tl-amt--hid:hover {
  color: var(--tl-ink-2) !important;
}
.tl-amt--xs {
  font-size: 12px;
}
.tl-amt--sm {
  font-size: 13px;
}
.tl-amt--md {
  font-size: 15px;
}
.tl-amt--lg {
  font-size: 19px;
}
.tl-amt--xl {
  font-size: 29px;
  letter-spacing: -0.03em;
}
.tl-amt--w-regular {
  font-weight: 400;
}
.tl-amt--w-medium {
  font-weight: 500;
}
.tl-amt--w-semibold {
  font-weight: 600;
}
.tl-amt--w-bold {
  font-weight: 700;
}
.tl-amt--chip {
  display: inline-block;
  padding: 1px 8px;
  border-radius: var(--tl-r-xs);
  background: var(--c-soft);
  color: var(--c-ink);
}
</style>
