<script setup lang="ts">
// Раздел листа документа или формы: заголовок с номером шага, содержимое.
//   titleStyle upper (заглавные, как на складе) | normal (обычный жирный) | none
//   density    compact | default | comfortable
//   divider    линия снизу (по умолч. да); tinted — серый фон раздела
//   n          номер шага; color — цвет номера
// Слот aside — справа в строке заголовка.
import type { TlColor, TlDensity } from '../utils/tlVariant'

interface Props {
  title?: string
  n?: string | number
  titleStyle?: 'upper' | 'normal' | 'none'
  density?: TlDensity
  divider?: boolean
  tinted?: boolean
  color?: TlColor
}

withDefaults(defineProps<Props>(), {
  titleStyle: 'upper',
  density: 'default',
  divider: true,
  color: 'brand',
})
</script>

<template>
  <section
    class="tl-sec"
    :class="[`tl-c-${color}`, `tl-sec--${density}`, `tl-sec--t-${titleStyle}`, { 'tl-sec--nodiv': !divider, 'tl-sec--tinted': tinted }]"
  >
    <div v-if="titleStyle !== 'none' && (title || $slots.aside)" class="tl-sec__title">
      <span v-if="n !== undefined" class="tl-sec__n">{{ String(n).padStart(2, '0') }}</span>
      {{ title }}
      <span v-if="$slots.aside" class="tl-sec__aside"><slot name="aside" /></span>
    </div>
    <slot />
  </section>
</template>

<style scoped>
.tl-sec {
  padding: 22px 28px;
  border-bottom: 1px solid var(--tl-line-2);
  font-family: var(--tl-font);
}
.tl-sec--compact {
  padding: 14px 18px;
}
.tl-sec--comfortable {
  padding: 30px 36px;
}
.tl-sec:last-child,
.tl-sec--nodiv {
  border-bottom-color: transparent;
}
.tl-sec--tinted {
  background: var(--tl-head);
}
.tl-sec__title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}
.tl-sec--t-upper .tl-sec__title {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--tl-ink-2);
}
.tl-sec--t-normal .tl-sec__title {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--tl-ink);
}
.tl-sec__n {
  font-family: var(--tl-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--c-solid);
}
.tl-sec--t-normal .tl-sec__n {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--c-soft);
  color: var(--c-ink);
}
.tl-sec__aside {
  margin-left: auto;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0;
  text-transform: none;
}
@media (max-width: 560px) {
  .tl-sec {
    padding: 18px;
  }
}
</style>
