<script setup lang="ts">
// Плашка-пояснение.
//   color    brand | blue | amber | red | green | neutral | dark
//            (устаревший tone: info → brand, warn → amber, danger → red, calm → neutral, blue)
//   variant  soft (по умолч.) | outline | solid | accent (белая с цветной полосой слева)
//   size     sm | md | lg
//   icon     иконка mdi; по умолчанию подбирается по цвету; '' — без иконки
//   title, closable (событие close), слот action — кнопка справа
import { computed } from 'vue'
import TlIcon from './Icon.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  color?: TlColor
  tone?: 'info' | 'blue' | 'warn' | 'danger' | 'calm' | 'success'
  variant?: 'soft' | 'outline' | 'solid' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  title?: string
  icon?: string
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'soft',
  size: 'md',
})
defineEmits<{ close: [] }>()

const toneMap = { info: 'brand', blue: 'blue', warn: 'amber', danger: 'red', calm: 'neutral', success: 'green' } as const
const c = computed<TlColor>(() => props.color ?? (props.tone ? toneMap[props.tone] : 'brand'))

const icons: Record<TlColor, string> = {
  brand: 'mdi-information-outline',
  blue: 'mdi-information-outline',
  amber: 'mdi-alert-outline',
  red: 'mdi-alert-circle-outline',
  green: 'mdi-check-circle-outline',
  neutral: '',
  dark: 'mdi-information-outline',
}
const ic = computed(() => (props.icon === undefined ? icons[c.value] : props.icon))
</script>

<template>
  <div
    class="tl-notice"
    :class="[`tl-c-${c}`, `tl-notice--${variant}`, `tl-notice--${size}`]"
    :role="c === 'red' ? 'alert' : undefined"
  >
    <TlIcon v-if="ic" :icon="ic" class="tl-notice__ic" />
    <div class="tl-notice__body">
      <div v-if="title" class="tl-notice__title">{{ title }}</div>
      <slot />
    </div>
    <div v-if="$slots.action" class="tl-notice__act"><slot name="action" /></div>
    <button v-if="closable" type="button" class="tl-notice__x" aria-label="Закрыть" @click="$emit('close')">
      <TlIcon icon="mdi-close" />
    </button>
  </div>
</template>

<style scoped>
.tl-notice {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 16px;
  border: 1px solid transparent;
  border-radius: var(--tl-r-md);
  font-family: var(--tl-font);
  font-size: 14px;
  line-height: 1.45;
}
.tl-notice--sm {
  padding: 8px 12px;
  gap: 8px;
  font-size: 13px;
  border-radius: var(--tl-r-sm);
}
.tl-notice--lg {
  padding: 18px 22px;
  gap: 14px;
  font-size: 15px;
  border-radius: var(--tl-r);
}
.tl-notice__ic {
  flex: none;
  font-size: 19px;
}
.tl-notice--lg .tl-notice__ic {
  font-size: 24px;
}
.tl-notice__body {
  flex: 1;
  min-width: 0;
}
.tl-notice__title {
  margin-bottom: 2px;
  font-weight: 600;
}
.tl-notice--lg .tl-notice__title {
  font-size: 16px;
}
.tl-notice__act {
  flex: none;
  align-self: center;
}
.tl-notice__x {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  margin: -2px -6px 0 0;
  padding: 0;
  border: none;
  border-radius: var(--tl-r-xs);
  background: none;
  color: inherit;
  font-size: 16px;
  opacity: 0.6;
  cursor: pointer;
}
.tl-notice__x:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 10%, transparent);
}
.tl-notice :deep(b),
.tl-notice :deep(.tl-num) {
  font-weight: 600;
}

.tl-notice--soft {
  background: var(--c-soft);
  color: var(--c-ink);
}
.tl-notice--soft.tl-c-brand {
  background: var(--tl-brand-3);
  border-color: var(--tl-brand-2);
  color: var(--tl-ink-2);
}
.tl-notice--soft.tl-c-brand .tl-notice__ic,
.tl-notice--soft.tl-c-brand .tl-notice__title,
.tl-notice--soft.tl-c-brand :deep(b) {
  color: var(--tl-brand-ink);
}
.tl-notice--soft.tl-c-neutral {
  background: var(--tl-line-2);
  color: var(--tl-ink-2);
}
.tl-notice--outline {
  background: var(--tl-card);
  border-color: var(--c-line);
  color: var(--tl-ink-2);
}
.tl-notice--outline .tl-notice__ic,
.tl-notice--outline .tl-notice__title {
  color: var(--c-text);
}
.tl-notice--solid {
  background: var(--c-solid);
  color: var(--c-on);
}
.tl-notice--accent {
  background: var(--tl-card);
  border-color: var(--tl-line);
  box-shadow: inset 4px 0 0 var(--c-solid);
  color: var(--tl-ink-2);
  padding-left: 20px;
}
.tl-notice--accent .tl-notice__ic,
.tl-notice--accent .tl-notice__title {
  color: var(--c-text);
}
</style>
