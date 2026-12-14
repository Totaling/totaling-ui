<script setup lang="ts">
// Многострочное поле: комментарии, заметки, причины.
// Вид как у TlField (size, variant, shape — pill не бывает, станет default),
// rows — начальная высота, autoGrow — растёт по тексту, resize — можно тянуть.
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useTlAttrs } from '../composables/useTlAttrs'
import TlField from './Field.vue'
import type { TlFieldLook } from '../utils/tlVariant'

defineOptions({ inheritAttrs: false })

interface Props extends TlFieldLook {
  label?: string
  hint?: string
  error?: string | false | null
  success?: string | false | null
  required?: boolean
  optional?: boolean
  rows?: number
  autoGrow?: boolean
  resize?: boolean
  counter?: boolean
  disabled?: boolean
  readonly?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  rows: 3,
  resize: true,
})

const model = defineModel<string | null>()
const { attrs, rootAttrs, controlAttrs } = useTlAttrs()
const el = ref<HTMLTextAreaElement>()

const counterText = computed(() => {
  if (!props.counter) return undefined
  const len = (model.value ?? '').length
  return attrs.maxlength ? `${len} / ${attrs.maxlength}` : String(len)
})

function grow() {
  if (!props.autoGrow || !el.value) return
  el.value.style.height = 'auto'
  el.value.style.height = `${el.value.scrollHeight + 2}px`
}

watch(model, () => nextTick(grow))
onMounted(grow)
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
    :shape="shape === 'pill' ? 'default' : shape"
    :label-position="labelPosition"
    :label-width="labelWidth"
  >
    <textarea
      v-bind="controlAttrs"
      :id="fid"
      ref="el"
      :value="model ?? ''"
      :rows="rows"
      class="tl-control"
      :class="{ 'tl-ta--fixed': !resize || autoGrow }"
      :required="required"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="invalid || undefined"
      :aria-describedby="describedBy"
      @input="model = ($event.target as HTMLTextAreaElement).value"
    />
  </TlField>
</template>

<style scoped>
textarea {
  min-height: 72px;
  resize: vertical;
}
.tl-ta--fixed {
  resize: none;
  overflow: hidden;
}
</style>
