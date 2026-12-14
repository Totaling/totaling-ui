<script setup lang="ts">
// Строка «параметр — значение»: карточки сотрудника, семьи, товара.
//   layout   row (в строку, значение справа — как в прототипе) | stack (подпись над значением)
//            | split (подпись фиксированной ширины, значение слева — для длинных значений)
//   density  compact | default | comfortable
//   align    right | left — выравнивание значения в layout="row"
//   masked   — «••••» и «Показать» (событие reveal); copyable — кнопка «копировать»
//   mono     — моноширинное значение; divider — линия снизу (по умолч. да)
import { ref } from 'vue'
import TlIcon from './Icon.vue'
import type { TlDensity } from '../utils/tlVariant'

interface Props {
  label: string
  value?: string | number | null
  masked?: boolean
  mono?: boolean
  layout?: 'row' | 'stack' | 'split'
  density?: TlDensity
  align?: 'right' | 'left'
  copyable?: boolean
  divider?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  layout: 'row',
  density: 'default',
  align: 'right',
  divider: true,
})
defineEmits<{ reveal: [] }>()

const copied = ref(false)
async function copy() {
  if (props.value === null || props.value === undefined) return
  try {
    await navigator.clipboard.writeText(String(props.value))
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    // буфер обмена недоступен (http, запрет браузера) — молча игнорируем
  }
}
</script>

<template>
  <div
    class="tl-kv"
    :class="[`tl-kv--${layout}`, `tl-kv--${density}`, `tl-kv--a-${align}`, { 'tl-kv--nodiv': !divider }]"
  >
    <span class="tl-kv__k">{{ label }}</span>
    <span class="tl-kv__v" :class="{ 'tl-num': mono }">
      <template v-if="masked">
        <span class="tl-kv__mask">••••••</span>
        <button type="button" class="tl-kv__btn" @click="$emit('reveal')">Показать</button>
      </template>
      <template v-else>
        <slot>{{ value ?? '—' }}</slot>
        <button
          v-if="copyable && value !== null && value !== undefined"
          type="button"
          class="tl-kv__copy"
          :aria-label="copied ? 'Скопировано' : 'Копировать'"
          :title="copied ? 'Скопировано' : 'Копировать'"
          @click="copy"
        >
          <TlIcon :icon="copied ? 'mdi-check' : 'mdi-content-copy'" size="14" />
        </button>
      </template>
    </span>
  </div>
</template>

<style scoped>
.tl-kv {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding: 11px 22px;
  border-bottom: 1px solid var(--tl-line-2);
  font-family: var(--tl-font);
  font-size: 14.5px;
}
.tl-kv--compact {
  padding: 7px 18px;
  font-size: 14px;
}
.tl-kv--comfortable {
  padding: 15px 26px;
}
.tl-kv:last-child,
.tl-kv--nodiv {
  border-bottom-color: transparent;
}
.tl-kv__k {
  flex: none;
  color: var(--tl-ink-2);
}
.tl-kv__v {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  min-width: 0;
  text-align: right;
  color: var(--tl-ink);
  overflow-wrap: anywhere;
}
.tl-kv--a-left .tl-kv__v {
  justify-content: flex-start;
  text-align: left;
  flex: 1;
}
.tl-kv--stack {
  flex-direction: column;
  gap: 2px;
}
.tl-kv--stack .tl-kv__k {
  font-size: 12.5px;
  color: var(--tl-ink-3);
}
.tl-kv--stack .tl-kv__v,
.tl-kv--split .tl-kv__v {
  justify-content: flex-start;
  text-align: left;
}
.tl-kv--split {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  justify-content: start;
}
.tl-kv__mask {
  color: var(--tl-ink-3);
  letter-spacing: 0.1em;
}
.tl-kv__btn {
  padding: 0 0 0 2px;
  border: none;
  background: none;
  color: var(--tl-blue);
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
}
.tl-kv__btn:hover {
  text-decoration: underline;
}
.tl-kv__copy {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: var(--tl-r-xs);
  background: none;
  color: var(--tl-ink-3);
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s;
}
.tl-kv:hover .tl-kv__copy,
.tl-kv__copy:focus-visible {
  opacity: 1;
}
.tl-kv__copy:hover {
  background: var(--tl-soft);
  color: var(--tl-ink);
}
@media (hover: none) {
  .tl-kv__copy {
    opacity: 1;
  }
}
@media (max-width: 560px) {
  .tl-kv--split {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
}
</style>
