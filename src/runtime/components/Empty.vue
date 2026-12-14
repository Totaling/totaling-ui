<script setup lang="ts">
// Пустое состояние: «Задач на сегодня нет», «Раздел доступен руководству».
//   size       sm (внутри строки таблицы) | md | lg (весь экран)
//   iconStyle  plain (серая иконка) | circle (иконка в цветном круге)
//   color      цвет круга иконки
//   align      center | left
// Слоты: default (текст), action (кнопки).
import TlIcon from './Icon.vue'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  title?: string
  text?: string
  icon?: string
  size?: 'sm' | 'md' | 'lg'
  iconStyle?: 'plain' | 'circle'
  color?: TlColor
  align?: 'center' | 'left'
  /** Устаревшее: то же, что size="sm". */
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  size: 'md',
  iconStyle: 'plain',
  color: 'brand',
  align: 'center',
})
</script>

<template>
  <div
    class="tl-empty"
    :class="[`tl-c-${color}`, `tl-empty--${compact ? 'sm' : size}`, `tl-empty--${align}`, `tl-empty--ic-${iconStyle}`]"
  >
    <span v-if="icon" class="tl-empty__ic"><TlIcon :icon="icon" /></span>
    <div v-if="title" class="tl-empty__title">{{ title }}</div>
    <div v-if="text || $slots.default" class="tl-empty__text"><slot>{{ text }}</slot></div>
    <div v-if="$slots.action" class="tl-empty__act"><slot name="action" /></div>
  </div>
</template>

<style scoped>
.tl-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 40px 24px;
  text-align: center;
  font-family: var(--tl-font);
  color: var(--tl-ink-3);
}
.tl-empty--left {
  align-items: flex-start;
  text-align: left;
}
.tl-empty--sm {
  padding: 20px 18px;
  gap: 4px;
}
.tl-empty--lg {
  padding: 72px 24px;
  gap: 8px;
}
.tl-empty__ic {
  display: grid;
  place-items: center;
  margin-bottom: 4px;
  font-size: 34px;
  color: var(--tl-line-strong);
}
.tl-empty--sm .tl-empty__ic {
  font-size: 26px;
}
.tl-empty--lg .tl-empty__ic {
  font-size: 48px;
}
.tl-empty--ic-circle .tl-empty__ic {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 30px;
}
.tl-empty--sm.tl-empty--ic-circle .tl-empty__ic {
  width: 44px;
  height: 44px;
  font-size: 22px;
}
.tl-empty--lg.tl-empty--ic-circle .tl-empty__ic {
  width: 88px;
  height: 88px;
  font-size: 42px;
}
.tl-empty__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--tl-ink-2);
}
.tl-empty--lg .tl-empty__title {
  font-size: 20px;
  color: var(--tl-ink);
}
.tl-empty__text {
  max-width: 440px;
  font-size: 14.5px;
}
.tl-empty--sm .tl-empty__text {
  font-size: 13.5px;
}
.tl-empty__act {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 10px;
}
</style>
