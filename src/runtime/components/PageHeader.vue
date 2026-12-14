<script setup lang="ts">
// Шапка экрана: «← назад», заголовок h1, подзаголовок, мета и кнопки справа.
//   size     sm 22 | md 30 (как в прототипе) | lg 38
//   icon     иконка в цветном квадрате слева от заголовка; color — её цвет
//   divider  линия под шапкой; sticky — прилипает к верху при прокрутке
//
// Слоты: title-after (бейдж у заголовка), meta, actions, below (вкладки под шапкой).
import TlIcon from './Icon.vue'
import { NuxtLink } from '#components'
import type { RouteLocationRaw } from 'vue-router'
import type { TlColor } from '../utils/tlVariant'

interface Props {
  title: string
  subtitle?: string
  backTo?: RouteLocationRaw
  backText?: string
  size?: 'sm' | 'md' | 'lg'
  icon?: string
  color?: TlColor
  divider?: boolean
  sticky?: boolean
}

withDefaults(defineProps<Props>(), {
  backText: 'Назад',
  size: 'md',
  color: 'brand',
})
</script>

<template>
  <div
    class="tl-ph"
    :class="[`tl-c-${color}`, `tl-ph--${size}`, { 'tl-ph--divider': divider, 'tl-ph--sticky': sticky }]"
  >
    <NuxtLink v-if="backTo" :to="backTo" class="tl-ph__back">
      <TlIcon icon="mdi-arrow-left" size="16" /> {{ backText }}
    </NuxtLink>
    <div class="tl-ph__row">
      <span v-if="icon" class="tl-ph__ic"><TlIcon :icon="icon" /></span>
      <div class="tl-ph__titles">
        <div class="tl-ph__line">
          <h1 class="tl-ph__title">{{ title }}</h1>
          <slot name="title-after" />
        </div>
        <div v-if="subtitle" class="tl-ph__sub">{{ subtitle }}</div>
      </div>
      <div v-if="$slots.meta" class="tl-ph__meta"><slot name="meta" /></div>
      <div v-if="$slots.actions" class="tl-ph__acts" :class="{ 'tl-ph__acts--push': !$slots.meta }">
        <slot name="actions" />
      </div>
    </div>
    <div v-if="$slots.below" class="tl-ph__below"><slot name="below" /></div>
  </div>
</template>

<style scoped>
.tl-ph {
  margin-bottom: 22px;
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.tl-ph--divider {
  padding-bottom: 18px;
  border-bottom: 1px solid var(--tl-line);
}
.tl-ph--sticky {
  position: sticky;
  top: 0;
  z-index: 5;
  padding-top: 12px;
  background: var(--tl-app);
}
.tl-ph__back {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--tl-brand-ink);
  text-decoration: none;
}
.tl-ph__back:hover {
  text-decoration: underline;
}
.tl-ph__row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 18px;
}
.tl-ph__ic {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: var(--tl-r);
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 26px;
}
.tl-ph--sm .tl-ph__ic {
  width: 36px;
  height: 36px;
  border-radius: var(--tl-r-md);
  font-size: 20px;
}
.tl-ph--lg .tl-ph__ic {
  width: 60px;
  height: 60px;
  border-radius: var(--tl-r-modal);
  font-size: 32px;
}
.tl-ph__titles {
  min-width: 0;
}
.tl-ph__line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.tl-ph__title {
  margin: 0;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
}
.tl-ph--sm .tl-ph__title {
  font-size: 22px;
  letter-spacing: -0.015em;
}
.tl-ph--lg .tl-ph__title {
  font-size: 38px;
  letter-spacing: -0.03em;
}
.tl-ph__sub {
  margin-top: 3px;
  font-size: 14.5px;
  color: var(--tl-ink-3);
}
.tl-ph__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-left: auto;
  font-size: 14px;
  color: var(--tl-ink-3);
}
.tl-ph__meta :deep(b) {
  font-weight: 500;
  color: var(--tl-ink-2);
}
.tl-ph__acts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tl-ph__acts--push {
  margin-left: auto;
}
.tl-ph__below {
  margin-top: 18px;
}
@media (max-width: 900px) {
  .tl-ph__title {
    font-size: 25px;
  }
  .tl-ph--lg .tl-ph__title {
    font-size: 30px;
  }
  .tl-ph__meta {
    width: 100%;
    margin-left: 0;
  }
}
</style>
