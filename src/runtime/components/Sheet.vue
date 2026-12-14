<script setup lang="ts">
// Лист документа: номер, заголовок, статус; тело — TlSection друг под другом.
//   surface  flat (по умолч., как склад) | card | soft | outline | tinted
//   color, elevation, radius
//   width    full | narrow (920px по центру, как формы склада) | medium (1100px)
//   paper    вид печатного листа: белый, без скругления, с тенью «бумаги»
import { tlBox } from '../utils/tlVariant'
import type { TlColor, TlElevation, TlRadius, TlSurface } from '../utils/tlVariant'

interface Props {
  title?: string
  docNo?: string
  surface?: TlSurface
  color?: TlColor
  elevation?: TlElevation
  radius?: TlRadius
  width?: 'full' | 'narrow' | 'medium'
  paper?: boolean
}

withDefaults(defineProps<Props>(), {
  surface: 'flat',
  color: 'brand',
  radius: 'md',
  width: 'full',
})
</script>

<template>
  <article
    class="tl-sheet"
    :class="[
      ...tlBox({ surface: paper ? 'flat' : surface, color, elevation: paper ? 2 : elevation, radius: paper ? 'none' : radius }),
      `tl-sheet--${width}`,
      { 'tl-sheet--paper': paper },
    ]"
  >
    <header v-if="title || docNo || $slots.status || $slots.actions" class="tl-sheet__head">
      <div>
        <div v-if="docNo" class="tl-sheet__no">{{ docNo }}</div>
        <h2 v-if="title" class="tl-sheet__title">{{ title }}</h2>
      </div>
      <div class="tl-sheet__side">
        <slot name="status" />
        <slot name="actions" />
      </div>
    </header>
    <slot />
  </article>
</template>

<style scoped>
.tl-sheet {
  border-radius: var(--tl-box-rad);
  overflow: hidden;
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.tl-sheet--narrow {
  max-width: 920px;
  margin-left: auto;
  margin-right: auto;
}
.tl-sheet--medium {
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
}
.tl-sheet--paper {
  border-color: transparent;
}
.tl-sheet__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px 28px;
  border-bottom: 1px solid var(--tl-line);
}
.tl-sheet__no {
  font-family: var(--tl-mono);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--tl-ink-2);
}
.tl-sheet__title {
  margin: 2px 0 0;
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.tl-sheet__side {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
@media (max-width: 560px) {
  .tl-sheet__head {
    padding: 16px 18px;
  }
}
</style>
