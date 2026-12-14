<script setup lang="ts">
// Обёртка поля формы: подпись, «необязательно» / «*», подсказка, ошибка,
// сообщение об успехе, счётчик. Задаёт и внешний вид контрола внутри:
//   size     xs | sm | md | lg (по умолч., как в прототипе)
//   variant  outline (белое с рамкой) | filled (серая заливка) | underline (только линия снизу)
//   shape    default | square | pill
//   labelPosition top | left (подпись слева колонкой — для карточек с длинными формами)
//   labelWidth — ширина колонки подписи при left (по умолч. 180px)
//
// Сами поля (TlInput, TlSelect…) уже обёрнуты в неё и принимают те же пропсы.
// Отдельно — для нестандартного содержимого:
//   <TlField label="Способ оплаты" v-slot="{ id }"> <TlSegmented :id="id" … /> </TlField>
import { computed, useId } from 'vue'
import { tlControl } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import type { TlFieldLook } from '../utils/tlVariant'

interface Props extends TlFieldLook {
  label?: string
  hint?: string
  error?: string | false | null
  success?: string | false | null
  required?: boolean
  optional?: boolean
  counter?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'lg',
  variant: 'outline',
  shape: 'default',
  labelPosition: 'top',
  labelWidth: '180px',
})

const autoId = useId()
const fieldId = computed(() => props.id ?? autoId)
const msgId = computed(() => `${fieldId.value}-msg`)
const hasMsg = computed(() => !!(props.error || props.success || props.hint))
</script>

<template>
  <div
    class="tl-f"
    :class="[
      ...tlControl(size, shape),
      `tl-f--${variant}`,
      `tl-f--label-${labelPosition}`,
      { 'tl-f--err': !!error, 'tl-f--ok': !error && !!success },
    ]"
    :style="labelPosition === 'left' ? { '--tl-label-w': labelWidth } : undefined"
  >
    <label v-if="label" class="tl-f__label" :for="fieldId">
      {{ label }}<span v-if="required" class="tl-f__req" aria-hidden="true"> *</span>
      <span v-if="optional" class="tl-f__opt">необязательно</span>
    </label>

    <div class="tl-f__ctl">
      <slot :id="fieldId" :describedBy="hasMsg ? msgId : undefined" :invalid="!!error" />

      <div v-if="hasMsg || counter" class="tl-f__meta">
        <span v-if="error" :id="msgId" class="tl-f__err" role="alert">{{ error }}</span>
        <span v-else-if="success" :id="msgId" class="tl-f__ok"><TlIcon icon="mdi-check" size="14" /> {{ success }}</span>
        <span v-else-if="hint" :id="msgId" class="tl-f__hint">{{ hint }}</span>
        <span v-if="counter" class="tl-f__ctr tl-num">{{ counter }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tl-f {
  display: flex;
  flex-direction: column;
  min-width: 0;
  font-family: var(--tl-font);
}
.tl-f--label-left {
  display: grid;
  grid-template-columns: var(--tl-label-w) minmax(0, 1fr);
  align-items: start;
  gap: 16px;
}
.tl-f__ctl {
  min-width: 0;
}
.tl-f__label {
  display: block;
  margin-bottom: 7px;
  font-size: 14px;
  font-weight: 500;
  color: var(--tl-ink-2);
}
.tl-f--label-left .tl-f__label {
  margin: 0;
  padding-top: calc((var(--tl-h) - 21px) / 2);
}
.tl-sz-xs > .tl-f__label,
.tl-sz-sm > .tl-f__label {
  font-size: 13px;
  margin-bottom: 5px;
}
.tl-f__req {
  color: var(--tl-red);
}
.tl-f__opt {
  margin-left: 6px;
  font-size: 13px;
  font-weight: 400;
  color: var(--tl-ink-3);
}
.tl-f__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 6px;
  font-size: 13px;
}
.tl-f__hint {
  color: var(--tl-ink-3);
}
.tl-f__err {
  color: var(--tl-red);
  font-weight: 500;
}
.tl-f__ok {
  color: var(--tl-green);
  font-weight: 500;
}
.tl-f__ctr {
  margin-left: auto;
  font-size: 12.5px;
  color: var(--tl-ink-3);
  white-space: nowrap;
}

/* ===== контрол: TlInput (обёртка .tl-control с <input> внутри), TlSelect,
   TlTextarea (сам элемент .tl-control) и нативные поля в слоте ===== */
.tl-f :deep(.tl-control) {
  display: flex;
  align-items: center;
  gap: var(--tl-gi);
  width: 100%;
  min-width: 0;
  min-height: var(--tl-h);
  padding: 0 calc(var(--tl-px) - 4px);
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-rad);
  background: var(--tl-card);
  color: var(--tl-ink);
  font-family: var(--tl-font);
  font-size: var(--tl-fs);
  line-height: 1.4;
  transition:
    border-color 0.12s,
    box-shadow 0.12s,
    background-color 0.12s;
}
.tl-f :deep(textarea.tl-control) {
  display: block;
  padding-top: calc((var(--tl-h) - 1.4em) / 2 - 1px);
  padding-bottom: calc((var(--tl-h) - 1.4em) / 2 - 1px);
}
.tl-f :deep(.tl-control input) {
  flex: 1;
  min-width: 0;
  height: calc(var(--tl-h) - 2px);
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: inherit;
  font: inherit;
}
.tl-f :deep(.tl-control::placeholder),
.tl-f :deep(.tl-control input::placeholder) {
  color: var(--tl-ink-3);
}
.tl-f :deep(.tl-control:hover:not(:focus-within):not(.tl-control--disabled)) {
  border-color: var(--tl-line-strong);
}
.tl-f :deep(.tl-control:focus-within) {
  outline: none;
  border-color: var(--tl-brand);
  box-shadow: 0 0 0 3px var(--tl-brand-2);
}
.tl-f :deep(.tl-control--disabled),
.tl-f :deep(.tl-control:disabled),
.tl-f :deep(.tl-control[readonly]),
.tl-f :deep(.tl-control--readonly) {
  background: var(--tl-head);
  color: var(--tl-ink-2);
  cursor: not-allowed;
}
.tl-f :deep(.tl-control--mono),
.tl-f :deep(.tl-control--mono input) {
  font-family: var(--tl-mono);
}
.tl-f :deep(.tl-affix) {
  flex: none;
  color: var(--tl-ink-3);
  font-size: calc(var(--tl-fs) - 0.5px);
  white-space: nowrap;
}
.tl-f :deep(.tl-affix .tl-icon) {
  font-size: var(--tl-ic);
}
.tl-f :deep(.tl-affix--btn) {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: var(--tl-r-xs);
  background: none;
  color: var(--tl-ink-3);
  cursor: pointer;
}
.tl-f :deep(.tl-affix--btn:hover) {
  background: var(--tl-soft);
  color: var(--tl-ink);
}

/* filled — серая заливка без рамки */
.tl-f--filled :deep(.tl-control) {
  border-color: transparent;
  background: var(--tl-soft);
}
.tl-f--filled :deep(.tl-control:hover:not(:focus-within):not(.tl-control--disabled)) {
  border-color: transparent;
  background: var(--tl-active);
}
.tl-f--filled :deep(.tl-control:focus-within) {
  background: var(--tl-card);
}

/* underline — только линия снизу */
.tl-f--underline :deep(.tl-control) {
  border-width: 0 0 1px;
  border-radius: 0;
  background: transparent;
  padding-left: 0;
  padding-right: 0;
}
.tl-f--underline :deep(.tl-control:focus-within) {
  box-shadow: 0 1px 0 var(--tl-brand);
}

/* состояния */
.tl-f--err :deep(.tl-control) {
  border-color: var(--tl-red);
  background: var(--tl-red-bg);
}
.tl-f--err :deep(.tl-control:focus-within) {
  box-shadow: 0 0 0 3px var(--tl-red-line);
}
.tl-f--underline.tl-f--err :deep(.tl-control) {
  background: transparent;
}
.tl-f--ok :deep(.tl-control) {
  border-color: var(--tl-green);
}
.tl-f--ok :deep(.tl-control:focus-within) {
  box-shadow: 0 0 0 3px var(--tl-green-bg);
}

@media (max-width: 700px) {
  .tl-f--label-left {
    display: flex;
    gap: 0;
  }
  .tl-f--label-left .tl-f__label {
    margin-bottom: 7px;
    padding-top: 0;
  }
}
</style>
