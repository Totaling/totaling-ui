<script setup lang="ts">
// Подтверждение действия на основе TlModal.
//   color   brand (обычное) | red (опасное) | amber (предупреждение) | green …
//   danger  — короткая запись для color="red"
//   icon    — иконка в круге у заголовка (по умолчанию подбирается по цвету; '' — без иконки)
//   size    xs | sm; align — кнопки по правому краю или растянуты (stretch)
//   requireText — подтверждение вводом слова («УДАЛИТЬ») для необратимых действий
import { ref, computed, watch } from 'vue'
import TlButton from './Button.vue'
import TlInput from './Input.vue'
import TlModal from './Modal.vue'
interface Props {
  title: string
  text?: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
  color?: 'brand' | 'red' | 'amber' | 'green' | 'blue' | 'dark'
  icon?: string
  size?: 'xs' | 'sm'
  align?: 'end' | 'stretch'
  requireText?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  confirmText: 'Подтвердить',
  cancelText: 'Отмена',
  size: 'sm',
  align: 'end',
})

const emit = defineEmits<{ confirm: []; cancel: [] }>()
const open = defineModel<boolean>({ default: false })
const typed = ref('')

watch(open, (v) => {
  if (v) typed.value = ''
})

const c = computed(() => props.color ?? (props.danger ? 'red' : 'brand'))
const icons = {
  brand: 'mdi-help-circle-outline',
  red: 'mdi-alert-octagon-outline',
  amber: 'mdi-alert-outline',
  green: 'mdi-check-circle-outline',
  blue: 'mdi-information-outline',
  dark: 'mdi-help-circle-outline',
} as const
const ic = computed(() => (props.icon === undefined ? icons[c.value] : props.icon || undefined))
const blocked = computed(() => !!props.requireText && typed.value.trim() !== props.requireText)

function cancel() {
  open.value = false
  emit('cancel')
}
</script>

<template>
  <TlModal
    v-model="open"
    :title="title"
    :size="size"
    :color="c"
    :icon="ic"
    :persistent="loading"
    :hide-close="loading"
  >
    <p v-if="text" class="tl-confirm__text">{{ text }}</p>
    <slot />
    <TlInput
      v-if="requireText"
      v-model="typed"
      class="tl-confirm__input"
      size="md"
      :label="`Для подтверждения введите «${requireText}»`"
      autocomplete="off"
      autofocus
    />
    <template #footer>
      <div class="tl-confirm__btns" :class="`tl-confirm__btns--${align}`">
        <TlButton :disabled="loading" :block="align === 'stretch'" @click="cancel">{{ cancelText }}</TlButton>
        <TlButton
          :color="c"
          variant="solid"
          :loading="loading"
          :disabled="blocked"
          :block="align === 'stretch'"
          @click="emit('confirm')"
        >
          {{ confirmText }}
        </TlButton>
      </div>
    </template>
  </TlModal>
</template>

<style scoped>
.tl-confirm__text {
  margin: 0;
  font-size: 15px;
  color: var(--tl-ink-2);
}
.tl-confirm__input {
  margin-top: 16px;
}
.tl-confirm__btns {
  display: flex;
  gap: 9px;
}
.tl-confirm__btns--stretch {
  width: 100%;
}
.tl-confirm__btns--stretch > * {
  flex: 1;
}
</style>
