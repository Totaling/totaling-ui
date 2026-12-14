<script setup lang="ts" generic="V extends TlValue">
// Карточки выбора: «Брак / Утеря / Нужды филиала», тарифы, способы доставки.
//   multiple  — несколько (v-model массивом, флажки), иначе один (радио)
//   columns   — сколько в ряду (на телефоне всегда 1)
//   color, size sm | md | lg
//   indicator none (как в прототипе) | radio | check — значок выбора в углу
//   layout    stack (подпись, под ней пояснение) | row (иконка слева)
//   fill      soft (по умолч.) | outline — заливка выбранной
// У пункта: icon, description, count (число справа), disabled.
import { useId } from 'vue'
import TlIcon from './Icon.vue'
import type { TlOption, TlValue } from '../utils/tlTypes'
import type { TlColor } from '../utils/tlVariant'

const props = withDefaults(
  defineProps<{
    items: TlOption<V>[]
    multiple?: boolean
    columns?: number
    color?: TlColor
    size?: 'sm' | 'md' | 'lg'
    indicator?: 'none' | 'radio' | 'check'
    layout?: 'stack' | 'row'
    fill?: 'soft' | 'outline'
    label?: string
  }>(),
  { columns: 3, color: 'brand', size: 'md', indicator: 'none', layout: 'stack', fill: 'soft' },
)

const model = defineModel<V | V[] | null>()
const name = useId()

function isOn(v: V) {
  return props.multiple ? Array.isArray(model.value) && model.value.includes(v) : model.value === v
}

function pick(v: V) {
  if (!props.multiple) {
    model.value = v
    return
  }
  const cur = Array.isArray(model.value) ? model.value : []
  model.value = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
}
</script>

<template>
  <div
    class="tl-choices"
    :class="[`tl-c-${color}`, `tl-choices--${size}`, `tl-choices--${layout}`, `tl-choices--${fill}`]"
    :role="multiple ? 'group' : 'radiogroup'"
    :aria-label="label"
    :style="{ '--tl-choice-cols': columns }"
  >
    <label
      v-for="it in items"
      :key="it.value"
      class="tl-choice"
      :class="{ 'tl-choice--off': it.disabled, 'tl-choice--on': isOn(it.value) }"
    >
      <input
        :type="multiple ? 'checkbox' : 'radio'"
        :name="name"
        :checked="isOn(it.value)"
        :disabled="it.disabled"
        @change="pick(it.value)"
      />
      <span class="tl-choice__box">
        <span v-if="it.icon" class="tl-choice__ic"><TlIcon :icon="it.icon" /></span>
        <span class="tl-choice__txt">
          <b>{{ it.label }}</b>
          <span v-if="it.description">{{ it.description }}</span>
        </span>
        <span v-if="it.count !== undefined" class="tl-choice__count tl-num">{{ it.count }}</span>
        <span
          v-if="indicator !== 'none'"
          class="tl-choice__ind"
          :class="`tl-choice__ind--${indicator}`"
          aria-hidden="true"
        >
          <TlIcon v-if="indicator === 'check' && isOn(it.value)" icon="mdi-check" />
        </span>
      </span>
    </label>
  </div>
</template>

<style scoped>
.tl-choices {
  display: grid;
  grid-template-columns: repeat(var(--tl-choice-cols), minmax(0, 1fr));
  gap: 10px;
  font-family: var(--tl-font);
}
.tl-choice {
  position: relative;
  display: block;
  cursor: pointer;
}
.tl-choice input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.tl-choice__box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  padding: 12px 14px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r-md);
  background: var(--tl-card);
  transition: 0.12s;
}
.tl-choices--sm .tl-choice__box {
  padding: 9px 11px;
  border-radius: var(--tl-r-sm);
}
.tl-choices--lg .tl-choice__box {
  padding: 18px 20px;
  border-radius: var(--tl-r);
}
.tl-choices--row .tl-choice__box {
  flex-direction: row;
  align-items: center;
  gap: 12px;
}
.tl-choice:hover .tl-choice__box {
  border-color: var(--tl-line-strong);
}
.tl-choice__ic {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: var(--tl-r-md);
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 20px;
}
.tl-choices--sm .tl-choice__ic {
  width: 28px;
  height: 28px;
  font-size: 16px;
}
.tl-choice__txt {
  flex: 1;
  min-width: 0;
}
.tl-choice__txt b {
  display: block;
  margin-bottom: 2px;
  font-size: 14px;
  font-weight: 600;
  color: var(--tl-ink);
}
.tl-choices--lg .tl-choice__txt b {
  font-size: 16px;
}
.tl-choice__txt span {
  display: block;
  font-size: 12.5px;
  line-height: 1.35;
  color: var(--tl-ink-2);
}
.tl-choice__count {
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-choices--stack .tl-choice__count {
  position: absolute;
  top: 12px;
  right: 14px;
}
.tl-choice__ind {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border: 1px solid var(--tl-line-strong);
  background: var(--tl-card);
  color: var(--c-on);
  font-size: 13px;
}
.tl-choices--stack .tl-choice__ind {
  position: absolute;
  top: 12px;
  right: 12px;
}
.tl-choice__ind--radio {
  border-radius: 50%;
}
.tl-choice__ind--check {
  border-radius: var(--tl-r-xs);
}
.tl-choice--on .tl-choice__ind {
  border-color: var(--c-solid);
}
.tl-choice--on .tl-choice__ind--radio {
  box-shadow: inset 0 0 0 4px var(--tl-card);
  background: var(--c-solid);
}
.tl-choice--on .tl-choice__ind--check {
  background: var(--c-solid);
}
.tl-choices--soft .tl-choice--on .tl-choice__box {
  border-color: var(--c-solid);
  background: var(--c-soft);
}
.tl-choices--outline .tl-choice--on .tl-choice__box {
  border-color: var(--c-solid);
  box-shadow: 0 0 0 3px var(--c-soft);
}
.tl-choice input:focus-visible + .tl-choice__box {
  outline: none;
  box-shadow: var(--tl-ring);
}
.tl-choice--off {
  opacity: 0.5;
  cursor: not-allowed;
}
@media (max-width: 700px) {
  .tl-choices {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
