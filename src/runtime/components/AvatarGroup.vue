<script setup lang="ts">
// Стопка аватаров: педагоги группы, участники задачи.
//   names — имена; max — сколько показать, остальные «+N»; size, shape, color (auto — по имени)
//   overlap — насколько заходят друг на друга: none | sm | md
import { computed } from 'vue'
import TlAvatar from './Avatar.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  names: string[]
  max?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
  shape?: 'circle' | 'rounded' | 'square'
  color?: TlColor | 'auto'
  overlap?: 'none' | 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  max: 4,
  size: 'sm',
  shape: 'circle',
  color: 'auto',
  overlap: 'md',
})

const shown = computed(() => props.names.slice(0, props.max))
const rest = computed(() => Math.max(0, props.names.length - props.max))
</script>

<template>
  <span class="tl-avg" :class="`tl-avg--${overlap}`" :title="names.join(', ')">
    <TlAvatar v-for="n in shown" :key="n" :name="n" :size="size" :shape="shape" :color="color" ring />
    <span v-if="rest" class="tl-avg__more" :class="[`tl-avg__more--${size}`, `tl-avg__more--${shape}`]">+{{ rest }}</span>
  </span>
</template>

<style scoped>
.tl-avg {
  display: inline-flex;
  align-items: center;
}
.tl-avg--sm > * + * {
  margin-left: -4px;
}
.tl-avg--md > * + * {
  margin-left: -7px;
}
.tl-avg--none {
  gap: 4px;
}
.tl-avg__more {
  display: inline-grid;
  place-items: center;
  background: var(--tl-soft);
  color: var(--tl-ink-2);
  box-shadow: 0 0 0 2px var(--tl-card);
  font-family: var(--tl-font);
  font-weight: 600;
}
.tl-avg__more--xs {
  width: 24px;
  height: 24px;
  font-size: 10px;
}
.tl-avg__more--sm {
  width: 32px;
  height: 32px;
  font-size: 11.5px;
}
.tl-avg__more--md {
  width: 38px;
  height: 38px;
  font-size: 12.5px;
}
.tl-avg__more--lg {
  width: 56px;
  height: 56px;
  font-size: 16px;
}
.tl-avg__more--circle {
  border-radius: 50%;
}
.tl-avg__more--rounded {
  border-radius: 28%;
}
.tl-avg__more--square {
  border-radius: var(--tl-r-xs);
}
</style>
