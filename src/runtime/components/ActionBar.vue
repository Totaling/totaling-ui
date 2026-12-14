<script setup lang="ts">
// Панель действий длинной формы: слева пояснение, справа кнопки.
//   position sticky (прилипает внутри области прокрутки) | fixed (к низу окна) | static (просто блок)
//   surface  glass (полупрозрачная с размытием, как в прототипе) | solid (белая) | tinted (серая)
//            | dark (тёмная — для массовых действий над выбранными строками)
//   align    between (пояснение слева, кнопки справа) | end | start | center
//   size     sm | md
import type { TlRadius } from '../utils/tlVariant'

interface Props {
  position?: 'sticky' | 'fixed' | 'static'
  surface?: 'glass' | 'solid' | 'tinted' | 'dark'
  align?: 'between' | 'end' | 'start' | 'center'
  size?: 'sm' | 'md'
  radius?: TlRadius
}

withDefaults(defineProps<Props>(), {
  position: 'sticky',
  surface: 'glass',
  align: 'between',
  size: 'md',
  radius: 'md',
})
</script>

<template>
  <div
    class="tl-abar"
    :class="[
      `tl-abar--${position}`,
      `tl-abar--${surface}`,
      `tl-abar--a-${align}`,
      `tl-abar--${size}`,
      `tl-rad-${position === 'fixed' ? 'none' : radius}`,
    ]"
  >
    <div v-if="$slots.note" class="tl-abar__note"><slot name="note" /></div>
    <div class="tl-abar__btns"><slot /></div>
  </div>
</template>

<style scoped>
.tl-abar {
  bottom: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: var(--tl-gap);
  padding: 12px 24px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-box-rad);
  font-family: var(--tl-font);
}
.tl-abar--sm {
  padding: 8px 16px;
  gap: 8px;
}
.tl-abar--sticky {
  position: sticky;
  box-shadow: 0 -4px 18px rgba(25, 21, 49, 0.06);
}
.tl-abar--fixed {
  position: fixed;
  left: 0;
  right: 0;
  margin: 0;
  border-width: 1px 0 0;
}
.tl-abar--glass {
  background: color-mix(in srgb, var(--tl-card) 92%, transparent);
  backdrop-filter: blur(6px);
}
.tl-abar--solid {
  background: var(--tl-card);
}
.tl-abar--tinted {
  background: var(--tl-head);
}
.tl-abar--dark {
  background: var(--tl-ink);
  border-color: var(--tl-ink);
  color: var(--tl-on);
  box-shadow: var(--tl-sh-toast);
}
.tl-abar--a-between {
  justify-content: space-between;
}
.tl-abar--a-end {
  justify-content: flex-end;
}
.tl-abar--a-start {
  justify-content: flex-start;
}
.tl-abar--a-center {
  justify-content: center;
}
.tl-abar__note {
  max-width: 460px;
  font-size: 12.5px;
  color: var(--tl-ink-2);
}
.tl-abar--dark .tl-abar__note {
  color: color-mix(in srgb, var(--tl-on) 85%, transparent);
  font-size: 14px;
}
.tl-abar__btns {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.tl-abar--a-between .tl-abar__btns {
  margin-left: auto;
}
</style>
