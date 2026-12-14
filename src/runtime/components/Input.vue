<script setup lang="ts">
// Текстовое поле. Внешний вид — как у TlField: size, variant (outline | filled |
// underline), shape, labelPosition. Сверх того:
//   prefix / suffix         — текст внутри поля: «₴», «шт.», «+380»
//   prefixIcon / suffixIcon — иконки mdi внутри поля
//   clearable               — крестик очистки
//   mono, align             — для сумм, дат, номеров
//   counter                 — счётчик символов (с maxlength)
//   password-тип получает кнопку «показать/скрыть»
// Остальные атрибуты (placeholder, maxlength, autocomplete…) уходят в <input>.
import { ref, computed } from 'vue'
import { useTlAttrs } from '../composables/useTlAttrs'
import TlField from './Field.vue'
import TlIcon from './Icon.vue'
import type { TlFieldLook } from '../utils/tlVariant'

defineOptions({ inheritAttrs: false })

interface Props extends TlFieldLook {
  label?: string
  hint?: string
  error?: string | false | null
  success?: string | false | null
  required?: boolean
  optional?: boolean
  type?: 'text' | 'number' | 'date' | 'email' | 'tel' | 'password' | 'search' | 'time' | 'datetime-local' | 'month'
  mono?: boolean
  align?: 'left' | 'right' | 'center'
  prefix?: string
  suffix?: string
  prefixIcon?: string
  suffixIcon?: string
  clearable?: boolean
  counter?: boolean
  disabled?: boolean
  readonly?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  align: 'left',
})

const model = defineModel<string | number | null>()
const { attrs, rootAttrs, controlAttrs } = useTlAttrs()
const reveal = ref(false)

const realType = computed(() => (props.type === 'password' && reveal.value ? 'text' : props.type))
const isMono = computed(
  () => props.mono || ['date', 'time', 'datetime-local', 'month'].includes(props.type),
)

const counterText = computed(() => {
  if (!props.counter) return undefined
  const len = String(model.value ?? '').length
  return attrs.maxlength ? `${len} / ${attrs.maxlength}` : String(len)
})

function onInput(e: Event) {
  const v = (e.target as HTMLInputElement).value
  model.value = props.type === 'number' ? (v === '' ? null : Number(v)) : v
}
</script>

<template>
  <TlField
    v-bind="rootAttrs"
    :id="id"
    v-slot="{ id: fid, describedBy, invalid }"
    :label="label"
    :hint="hint"
    :error="error"
    :success="success"
    :required="required"
    :optional="optional"
    :counter="counterText"
    :size="size"
    :variant="variant"
    :shape="shape"
    :label-position="labelPosition"
    :label-width="labelWidth"
  >
    <div
      class="tl-control"
      :class="{ 'tl-control--mono': isMono, 'tl-control--disabled': disabled, 'tl-control--readonly': readonly }"
    >
      <span v-if="prefixIcon" class="tl-affix"><TlIcon :icon="prefixIcon" /></span>
      <span v-if="prefix" class="tl-affix">{{ prefix }}</span>
      <input
        v-bind="controlAttrs"
        :id="fid"
        :type="realType"
        :value="model ?? ''"
        :style="{ textAlign: align }"
        :required="required"
        :disabled="disabled"
        :readonly="readonly"
        :aria-invalid="invalid || undefined"
        :aria-describedby="describedBy"
        @input="onInput"
      />
      <button
        v-if="clearable && model !== null && model !== undefined && model !== '' && !disabled && !readonly"
        type="button"
        class="tl-affix tl-affix--btn"
        aria-label="Очистить"
        @click="model = type === 'number' ? null : ''"
      >
        <TlIcon icon="mdi-close" size="16" />
      </button>
      <button
        v-if="type === 'password'"
        type="button"
        class="tl-affix tl-affix--btn"
        :aria-label="reveal ? 'Скрыть пароль' : 'Показать пароль'"
        @click="reveal = !reveal"
      >
        <TlIcon :icon="reveal ? 'mdi-eye-off-outline' : 'mdi-eye-outline'" size="17" />
      </button>
      <span v-if="suffix" class="tl-affix">{{ suffix }}</span>
      <span v-if="suffixIcon" class="tl-affix"><TlIcon :icon="suffixIcon" /></span>
    </div>
  </TlField>
</template>
