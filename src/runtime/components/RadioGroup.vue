<script setup lang="ts" generic="V extends TlValue">
// Группа переключателей «один из»: простые радиокнопки списком.
// Для выбора с пояснениями и иконками — TlChoiceCards, для 2–4 коротких — TlSegmented.
//   direction column | row, color, size sm | md | lg; у пункта description и disabled.
import { useId } from 'vue'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlColor } from '../utils/tlVariant'

withDefaults(
  defineProps<{
    items: TlOption<V>[]
    direction?: 'column' | 'row'
    color?: TlColor
    size?: 'sm' | 'md' | 'lg'
    label?: string
  }>(),
  { direction: 'column', color: 'brand', size: 'md' },
)

const model = defineModel<V | null>()
const name = useId()
</script>

<template>
  <div
    class="tl-radios"
    :class="[`tl-c-${color}`, `tl-radios--${direction}`, `tl-radios--${size}`]"
    role="radiogroup"
    :aria-label="label"
  >
    <label v-for="it in items" :key="it.value" class="tl-radio" :class="{ 'tl-radio--off': it.disabled }">
      <input v-model="model" type="radio" :name="name" :value="it.value" :disabled="it.disabled" />
      <span>
        <span class="tl-radio__l">{{ it.label }}</span>
        <span v-if="it.description" class="tl-radio__d">{{ it.description }}</span>
      </span>
    </label>
  </div>
</template>

<style scoped>
.tl-radios {
  display: flex;
  gap: 10px;
  font-family: var(--tl-font);
}
.tl-radios--column {
  flex-direction: column;
}
.tl-radios--row {
  flex-wrap: wrap;
  gap: 10px 22px;
}
.tl-radio {
  display: inline-flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 14.5px;
  color: var(--tl-ink);
  cursor: pointer;
}
.tl-radio input {
  flex: none;
  width: 17px;
  height: 17px;
  margin: 2px 0 0;
  accent-color: var(--c-solid);
  cursor: pointer;
}
.tl-radios--sm .tl-radio {
  font-size: 13px;
  gap: 7px;
}
.tl-radios--sm .tl-radio input {
  width: 14px;
  height: 14px;
}
.tl-radios--lg .tl-radio {
  font-size: 16px;
  gap: 11px;
}
.tl-radios--lg .tl-radio input {
  width: 20px;
  height: 20px;
  margin-top: 1px;
}
.tl-radio__l {
  display: block;
}
.tl-radio__d {
  display: block;
  margin-top: 1px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-radio--off {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
