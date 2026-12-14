<script setup lang="ts">
// Иконка набора: глиф MDI (@mdi/font) без Vuetify.
//   <TlIcon icon="mdi-plus" />                 — 1.5em от шрифта родителя (как было у v-icon)
//   <TlIcon icon="mdi-plus" :size="16" />      — точный размер в px (или строкой: '1.2em')
//   <TlIcon icon="mdi-alert" label="Ошибка" />  — смысловая иконка: role="img" + aria-label
//
// Размер можно задать и снаружи: классом на самой иконке (`.tl-btn__ic { font-size: … }`)
// или переменной `--tl-icon-size` у родителя (`.tl-ibtn { --tl-icon-size: 1.2em }`).
// Свои стили у иконки с нулевой специфичностью (:where), поэтому любой класс их перебивает.
//
// Глиф MDI занимает ~20/24 от кегля (поля по 2px заложены в сетку 24), поэтому
// визуально иконка меньше своего бокса — множитель 1.5em это компенсирует.
// Где есть -outline-вариант глифа, берите его: он легче заливного.

import { computed } from 'vue'
interface Props {
  icon: string
  size?: number | string
  label?: string
}

const props = defineProps<Props>()

const style = computed(() => {
  if (props.size === undefined) return undefined
  return { fontSize: typeof props.size === 'number' ? `${props.size}px` : props.size }
})
</script>

<template>
  <i
    class="tl-icon mdi"
    :class="icon"
    :style="style"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  />
</template>

<style>
:where(.tl-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 1em;
  height: 1em;
  font-size: var(--tl-icon-size, 1.5em);
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-indent: 0;
  vertical-align: middle;
  user-select: none;
}
:where(.tl-icon)::before {
  font-size: inherit;
  line-height: 1;
}
</style>
