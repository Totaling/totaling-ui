<script setup lang="ts">
// Панель-карточка: шапка (заголовок, счётчики, действия), тело, подвал.
//   surface   card | flat | outline | soft | tinted | solid | plain   (по умолч. card)
//   color     цвет для tinted / solid / accent
//   elevation 0–3, radius none | sm | md, density compact | default | comfortable
//   header    tinted (серая шапка, как в прототипе) | plain (белая) | none
//   accent    top | left — цветная полоса по краю
//   icon / subtitle — иконка и подзаголовок в шапке
//   collapsible — сворачивается кликом по шапке (v-model:open)
//   padded    — отступы в теле (для текста; таблицы и строки ставятся без них)
//
// Слоты: counters, actions, head (вся шапка), default, footer.
import { computed, useSlots, useId } from 'vue'
import { tlBox } from '../utils/tlVariant'
import TlIcon from './Icon.vue'
import { NuxtLink } from '#components'
import type { RouteLocationRaw } from 'vue-router'
import type { TlColor, TlDensity, TlElevation, TlRadius, TlSurface } from '../utils/tlVariant'

interface Props {
  title?: string
  subtitle?: string
  icon?: string
  titleTag?: 'h2' | 'h3'
  surface?: TlSurface
  color?: TlColor
  elevation?: TlElevation
  radius?: TlRadius
  density?: TlDensity
  header?: 'tinted' | 'plain' | 'none'
  accent?: 'top' | 'left'
  collapsible?: boolean
  padded?: boolean
  footerText?: string
  footerTo?: RouteLocationRaw
}

const props = withDefaults(defineProps<Props>(), {
  titleTag: 'h2',
  surface: 'card',
  color: 'brand',
  radius: 'md',
  density: 'default',
  header: 'tinted',
})

const open = defineModel<boolean>('open', { default: true })
const slots = useSlots()
const titleId = useId()
const bodyId = useId()

const hasHead = computed(
  () => props.header !== 'none' && (props.title || slots.counters || slots.actions || slots.head),
)

function toggle() {
  if (props.collapsible) open.value = !open.value
}
</script>

<template>
  <section
    class="tl-panel"
    :class="[
      ...tlBox({ surface, color, elevation, radius, density }),
      `tl-panel--head-${header}`,
      accent ? `tl-panel--accent-${accent}` : '',
    ]"
    :aria-labelledby="title ? titleId : undefined"
  >
    <header v-if="hasHead" class="tl-panel__head" :class="{ 'tl-panel__head--closed': collapsible && !open }">
      <slot name="head">
        <button
          v-if="collapsible"
          type="button"
          class="tl-panel__toggle"
          :aria-expanded="open"
          :aria-controls="bodyId"
          @click="toggle"
        >
          <TlIcon :icon="open ? 'mdi-chevron-down' : 'mdi-chevron-right'" />
        </button>
        <span v-if="icon" class="tl-panel__ic"><TlIcon :icon="icon" /></span>
        <div class="tl-panel__titles">
          <component :is="titleTag" v-if="title" :id="titleId" class="tl-panel__title">{{ title }}</component>
          <div v-if="subtitle" class="tl-panel__sub">{{ subtitle }}</div>
        </div>
        <div v-if="slots.counters" class="tl-panel__counters"><slot name="counters" /></div>
        <div v-if="slots.actions" class="tl-panel__actions"><slot name="actions" /></div>
      </slot>
    </header>

    <div v-show="open" :id="bodyId" class="tl-panel__body" :class="{ 'tl-panel__body--padded': padded }">
      <slot />
    </div>

    <footer v-if="open && (slots.footer || footerText)" class="tl-panel__foot">
      <slot name="footer">
        <NuxtLink v-if="footerTo" :to="footerTo" class="tl-panel__link">{{ footerText }}</NuxtLink>
        <span v-else>{{ footerText }}</span>
      </slot>
    </footer>
  </section>
</template>

<style scoped>
.tl-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: var(--tl-box-rad);
  overflow: hidden;
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.tl-panel--accent-top {
  border-top: 3px solid var(--c-solid);
}
.tl-panel--accent-left {
  border-left: 4px solid var(--c-solid);
}
.tl-panel__head {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: calc(var(--tl-pad-y) * 2 + 24px);
  padding: 10px var(--tl-pad-x);
  border-bottom: 1px solid var(--tl-line-2);
}
.tl-panel--head-tinted .tl-panel__head {
  background: var(--tl-head);
}
.tl-panel__head--closed {
  border-bottom-color: transparent;
}
.tl-panel__toggle {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  margin-left: -6px;
  padding: 0;
  border: none;
  border-radius: var(--tl-r-sm);
  background: none;
  color: var(--tl-ink-3);
  font-size: 20px;
  cursor: pointer;
}
.tl-panel__toggle:hover {
  background: var(--tl-soft);
  color: var(--tl-ink);
}
.tl-panel__ic {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: var(--tl-r-md);
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 19px;
}
.tl-surface-solid .tl-panel__ic {
  background: color-mix(in srgb, var(--c-on) 18%, transparent);
  color: var(--c-on);
}
.tl-panel__titles {
  min-width: 0;
}
.tl-panel__title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.tl-dens-compact .tl-panel__title {
  font-size: 15.5px;
}
.tl-dens-comfortable .tl-panel__title {
  font-size: 19px;
}
.tl-panel__sub {
  margin-top: 1px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-panel__counters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.tl-panel__actions {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-left: auto;
}
.tl-panel__body {
  flex: 1;
  min-width: 0;
}
.tl-panel__body--padded {
  padding: var(--tl-pad-y) var(--tl-pad-x);
}
.tl-panel__foot {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  margin-top: auto;
  padding: 8px var(--tl-pad-x);
  border-top: 1px solid var(--tl-line-2);
  background: var(--tl-head);
  font-size: 14px;
  color: var(--tl-ink-3);
}
.tl-panel--head-plain .tl-panel__foot {
  background: transparent;
}
.tl-panel__link {
  color: var(--c-ink, var(--tl-brand-ink));
  font-weight: 500;
  text-decoration: none;
}
.tl-surface-solid .tl-panel__link {
  color: var(--c-on);
}
.tl-panel__link:hover {
  text-decoration: underline;
}
@media (max-width: 900px) {
  .tl-panel__head {
    flex-wrap: wrap;
  }
}
@media (max-width: 560px) {
  .tl-panel__actions {
    margin-left: 0;
    width: 100%;
  }
}
</style>
