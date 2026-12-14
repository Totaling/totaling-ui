<script setup lang="ts">
// Меню действий «⋯» на Reka UI DropdownMenu: стрелки, поиск по первой букве,
// Esc, возврат фокуса на кнопку, переворот у края экрана.
//   size     sm | md | lg — высота пунктов
//   location bottom-end (по умолч.) | bottom-start | top-end | top-start
//   width    минимальная ширина, px
//   title    подпись над пунктами (серым, заглавными)
//   icon     иконка кнопки-активатора (по умолч. «⋯»); activatorVariant — её заливка
// У пункта: label, icon, hint (справа серым), danger, disabled, divider, onClick.
// Слот activator — своя кнопка: <template #activator>…</template>. Она должна
// принимать атрибуты на корневой элемент (как TlButton/TlIconButton).
import { ref, computed } from 'vue'
import TlIcon from './Icon.vue'
import TlIconButton from './IconButton.vue'
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from 'reka-ui'
import type { TlMenuItem } from '../utils/tlTypes'
import type { TlPaint, TlSize } from '../utils/tlVariant'

const props = withDefaults(
  defineProps<{
    items: TlMenuItem[]
    label?: string
    size?: 'sm' | 'md' | 'lg'
    location?: 'bottom-end' | 'bottom-start' | 'top-end' | 'top-start'
    width?: number
    title?: string
    icon?: string
    activatorVariant?: Exclude<TlPaint, 'link'>
    activatorSize?: TlSize
  }>(),
  {
    label: 'Ещё действия',
    size: 'md',
    location: 'bottom-end',
    width: 200,
    icon: 'mdi-dots-horizontal',
    activatorVariant: 'outline',
    activatorSize: 'md',
  },
)

const open = ref(false)
const side = computed(() => props.location.split('-')[0] as 'bottom' | 'top')
const align = computed(() => props.location.split('-')[1] as 'start' | 'end')
</script>

<template>
  <!-- Esc закрывает только меню: ловим его на самом меню, иначе окно Vuetify
       вокруг (v-dialog слушает Esc на window) закроется вместе с меню. -->
  <!-- modal=false: страница под меню не блокируется и не прыгает полоса прокрутки -->
  <DropdownMenuRoot v-model:open="open" :modal="false">
    <DropdownMenuTrigger as-child>
      <!-- props — пустой объект для совместимости со старым `v-bind="props"` -->
      <slot name="activator" :props="{}">
        <TlIconButton :icon="icon" :label="label" :variant="activatorVariant" :size="activatorSize" />
      </slot>
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        class="tl-pop tl-menu"
        :class="`tl-menu--${size}`"
        :side="side"
        :align="align"
        :side-offset="6"
        :collision-padding="8"
        :style="{ minWidth: `${width}px` }"
        @keydown.esc.stop="open = false"
      >
        <DropdownMenuLabel v-if="title" class="tl-pop__label">{{ title }}</DropdownMenuLabel>
        <template v-for="(it, i) in items" :key="i">
          <DropdownMenuSeparator v-if="it.divider" class="tl-pop__sep" />
          <DropdownMenuItem
            v-else
            class="tl-pop__item"
            :class="{ 'tl-pop__item--danger': it.danger }"
            :disabled="it.disabled"
            @select="it.onClick?.()"
          >
            <TlIcon v-if="it.icon" :icon="it.icon" />
            <span class="tl-menu__l">{{ it.label }}</span>
            <span v-if="it.hint" class="tl-menu__hint">{{ it.hint }}</span>
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<!-- Содержимое меню рендерится порталом в <body> — стили без scoped. -->
<style>
.tl-menu--sm .tl-pop__item {
  padding: 5px 10px;
  font-size: 13px;
}
.tl-menu--lg .tl-pop__item {
  padding: 11px 14px;
  font-size: 15px;
}
.tl-menu__l {
  flex: 1;
}
.tl-menu__hint {
  font-family: var(--tl-mono);
  font-size: 12px;
  color: var(--tl-ink-3);
}
</style>
