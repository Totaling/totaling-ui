<script setup lang="ts">
// Аватар с инициалами или фото.
//   size    xs 24 | sm 32 | md 38 | lg 56 | xl 96
//   shape   circle | rounded | square
//   color   цвет набора или 'auto' — по имени (один человек — всегда один цвет)
//   variant soft (по умолч.) | solid
//   status  цвет точки-статуса в углу (green — на смене, red — отсутствует…)
//   ring    белое кольцо (для стопки аватаров)
import { computed } from 'vue'
import { tlPaint, tlColorByName } from '../utils/tlVariant'
import { tlInitials } from '../utils/tlFormat'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  name?: string
  src?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  shape?: 'circle' | 'rounded' | 'square'
  color?: TlColor | 'auto'
  variant?: 'soft' | 'solid'
  status?: TlColor | 'muted'
  ring?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  shape: 'circle',
  color: 'brand',
  variant: 'soft',
})

const initials = computed(() => tlInitials(props.name))
const c = computed<TlColor>(() => (props.color === 'auto' ? tlColorByName(props.name) : props.color))
</script>

<template>
  <span
    class="tl-av"
    :class="[...tlPaint(c, variant, false), `tl-av--${size}`, `tl-av--${shape}`, { 'tl-av--ring': ring }]"
    :title="name"
    role="img"
    :aria-label="name"
  >
    <img v-if="src" :src="src" alt="" />
    <template v-else>{{ initials }}</template>
    <span
      v-if="status"
      class="tl-av__st"
      :class="status === 'muted' ? 'tl-av__st--muted' : `tl-c-${status}`"
      aria-hidden="true"
    />
  </span>
</template>

<style scoped>
.tl-av {
  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  border-width: 0;
  font-family: var(--tl-font);
  font-weight: 600;
  line-height: 1;
}
.tl-av img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
}
.tl-av--xs {
  width: 24px;
  height: 24px;
  font-size: 10px;
}
.tl-av--sm {
  width: 32px;
  height: 32px;
  font-size: 12px;
}
.tl-av--md {
  width: 38px;
  height: 38px;
  font-size: 13px;
}
.tl-av--lg {
  width: 56px;
  height: 56px;
  font-size: 19px;
}
.tl-av--xl {
  width: 96px;
  height: 96px;
  font-size: 30px;
}
.tl-av--circle {
  border-radius: 50%;
}
.tl-av--rounded {
  border-radius: 28%;
}
.tl-av--square {
  border-radius: var(--tl-r-xs);
}
.tl-av--ring {
  box-shadow: 0 0 0 2px var(--tl-card);
}
.tl-av__st {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 28%;
  height: 28%;
  min-width: 8px;
  min-height: 8px;
  border-radius: 50%;
  background: var(--c-solid);
  box-shadow: 0 0 0 2px var(--tl-card);
}
.tl-av__st--muted {
  background: var(--tl-ink-4);
}
@media (max-width: 900px) {
  .tl-av--xl {
    width: 72px;
    height: 72px;
    font-size: 24px;
  }
}
</style>
