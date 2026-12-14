<script setup lang="ts">
// Модальное окно на Reka UI Dialog: фокус внутри окна, Esc, блокировка прокрутки,
// возврат фокуса на кнопку, открывшую окно.
//   size      xs 400 | sm 520 | md 640 | lg 760 | xl 860 | xxl 1080 | full (на весь экран)
//             у боковой панели: xs 360 | sm 440 | md 560 | lg и шире 720
//   placement center | top (ближе к верху, для длинных форм) | right | left (боковая панель)
//   header    plain (белая шапка, как в прототипе) | tinted (серая) | color (заливка color) | none
//   footer    tinted (серый подвал, как в прототипе) | plain
//   color     цвет шапки при header="color" и иконки
//   icon      иконка в цветном круге слева от заголовка (для подтверждений)
//   radius    скругление окна; persistent (не закрывать кликом мимо и Esc); hideClose;
//   bodyPadding (false — тело без отступов)
//
// Слоты: default, sub, badge, footer-left, footer. Событие close — после анимации закрытия.
// Внутри окна — только поля Tl*: выпадашки Vuetify (v-select, v-menu) окажутся под окном.
import { ref, computed, useSlots } from 'vue'
import TlIcon from './Icon.vue'
import TlIconButton from './IconButton.vue'
import { DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from 'reka-ui'
import type { TlColor, TlRadius } from '../utils/tlVariant'

interface Props {
  title: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'full'
  placement?: 'center' | 'top' | 'right' | 'left'
  header?: 'plain' | 'tinted' | 'color' | 'none'
  footer?: 'tinted' | 'plain'
  color?: TlColor
  icon?: string
  radius?: TlRadius
  persistent?: boolean
  hideClose?: boolean
  bodyPadding?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'sm',
  placement: 'center',
  header: 'plain',
  footer: 'tinted',
  color: 'brand',
  radius: 'md',
  bodyPadding: true,
})

const emit = defineEmits<{ close: [] }>()
const open = defineModel<boolean>({ default: false })
const slots = useSlots()

const WIDTHS = { xs: 400, sm: 520, md: 640, lg: 760, xl: 860, xxl: 1080 } as const
const SIDE_WIDTHS = { xs: 360, sm: 440, md: 560 } as const

const isSide = computed(() => props.placement === 'left' || props.placement === 'right')
const isFull = computed(() => props.size === 'full')
const width = computed(() => {
  if (isFull.value) return undefined
  const px = isSide.value
    ? (SIDE_WIDTHS[props.size as keyof typeof SIDE_WIDTHS] ?? 720)
    : WIDTHS[props.size as keyof typeof WIDTHS]
  return `${px}px`
})

// Без слота sub описания у окна нет — снимаем aria-describedby, иначе Reka ругается.
const describedBy = computed(() => (slots.sub ? {} : { 'aria-describedby': undefined }))

// persistent: клик мимо или Esc — окно чуть вздрагивает вместо закрытия.
// Через Web Animations, чтобы не перезапускать CSS-анимацию появления.
const bodyEl = ref<HTMLElement>()
function refuse(e: Event) {
  if (!props.persistent) return
  e.preventDefault()
  bodyEl.value?.parentElement?.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.015)' }, { transform: 'scale(1)' }],
    { duration: 160, easing: 'ease-out' },
  )
}

// При открытии фокус — на поле с autofocus, если оно есть, иначе на само окно,
// а не на первую кнопку (крестик): Enter не закроет окно случайно, Tab ведёт по полям.
function focusWindow(e: Event) {
  e.preventDefault()
  const win = bodyEl.value?.parentElement
  const target = win?.querySelector<HTMLElement>('[autofocus]') ?? win
  target?.focus({ preventScroll: true })
}

function close() {
  open.value = false
}
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay
        class="tl-scrim tl-dialog"
        :class="[`tl-dialog--${placement}`, { 'tl-dialog--full': isFull }]"
      >
        <DialogContent
          as-child
          v-bind="describedBy"
          @escape-key-down="refuse"
          @pointer-down-outside="refuse"
          @focus-outside.prevent
          @open-auto-focus="focusWindow"
          @close-auto-focus="emit('close')"
        >
          <div
            class="tl-modal"
            :class="[
              `tl-c-${color}`,
              `tl-rad-${isFull ? 'none' : radius}`,
              `tl-modal--head-${header}`,
              `tl-modal--foot-${footer}`,
              `tl-modal--${placement}`,
              { 'tl-modal--side': isSide, 'tl-modal--full': isFull },
            ]"
            :style="{ '--tl-modal-w': width }"
          >
            <header v-if="header !== 'none'" class="tl-modal__head">
              <div class="tl-modal__top">
                <span v-if="icon" class="tl-modal__ic"><TlIcon :icon="icon" /></span>
                <DialogTitle as="h3" class="tl-modal__title">{{ title }}</DialogTitle>
                <slot name="badge" />
                <TlIconButton
                  v-if="!hideClose"
                  icon="mdi-close"
                  label="Закрыть"
                  variant="ghost"
                  :color="header === 'color' ? 'dark' : 'neutral'"
                  class="tl-modal__x"
                  @click="close"
                />
              </div>
              <DialogDescription v-if="$slots.sub" as="div" class="tl-modal__sub"><slot name="sub" /></DialogDescription>
            </header>
            <DialogTitle v-else class="tl-sr">{{ title }}</DialogTitle>

            <div ref="bodyEl" class="tl-modal__body" :class="{ 'tl-modal__body--flush': !bodyPadding }">
              <slot />
            </div>

            <footer v-if="$slots.footer || $slots['footer-left']" class="tl-modal__foot">
              <div v-if="$slots['footer-left']" class="tl-modal__foot-left"><slot name="footer-left" /></div>
              <div class="tl-modal__foot-right"><slot name="footer" /></div>
            </footer>
          </div>
        </DialogContent>
      </DialogOverlay>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.tl-modal {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: var(--tl-modal-w, 520px);
  max-height: calc(100vh - 48px);
  background: var(--tl-card);
  border-radius: var(--tl-box-rad);
  box-shadow: var(--tl-sh-modal);
  font-family: var(--tl-font);
  color: var(--tl-ink);
  overflow: hidden;
  outline: none;
}
/* скругление окна по умолчанию — как у модалок прототипа (16px) */
.tl-modal.tl-rad-md {
  --tl-box-rad: var(--tl-r-modal);
}
.tl-modal--side,
.tl-modal--full {
  height: 100vh;
  max-height: 100vh;
}
.tl-modal--side {
  border-radius: 0;
}
.tl-modal--full {
  max-width: none;
}

.tl-modal__head {
  flex: none;
  padding: 20px 26px 17px;
  border-bottom: 1px solid var(--tl-line-2);
}
.tl-modal--head-tinted .tl-modal__head {
  background: var(--tl-head);
}
.tl-modal--head-color .tl-modal__head {
  background: var(--c-solid);
  border-bottom-color: var(--c-solid);
  color: var(--c-on);
}
.tl-modal--head-color .tl-modal__sub,
.tl-modal--head-color .tl-modal__sub :deep(b) {
  color: color-mix(in srgb, var(--c-on) 85%, transparent);
}
.tl-modal--head-color .tl-modal__x {
  color: var(--c-on) !important;
}
.tl-modal--head-color .tl-modal__x:hover {
  background: color-mix(in srgb, var(--c-on) 16%, transparent) !important;
}
.tl-modal__top {
  display: flex;
  align-items: center;
  gap: 12px;
}
.tl-modal__ic {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--c-soft);
  color: var(--c-ink);
  font-size: 22px;
}
.tl-modal--head-color .tl-modal__ic {
  background: color-mix(in srgb, var(--c-on) 18%, transparent);
  color: var(--c-on);
}
.tl-modal__title {
  margin: 0;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.tl-modal__x {
  margin-left: auto;
  margin-right: -8px;
}
.tl-modal__sub {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin-top: 12px;
  font-size: 14px;
  color: var(--tl-ink-3);
}
.tl-modal__sub :deep(b) {
  font-weight: 500;
  color: var(--tl-ink-2);
}
.tl-modal__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 22px 26px;
}
.tl-modal__body--flush {
  padding: 0;
}
.tl-modal__foot {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  padding: 16px 26px;
  border-top: 1px solid var(--tl-line-2);
}
.tl-modal--foot-tinted .tl-modal__foot {
  background: var(--tl-head);
}
.tl-modal__foot-left {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-right: auto;
}
.tl-modal__foot-right {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-left: auto;
}
.tl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
@media (max-width: 560px) {
  .tl-modal__head,
  .tl-modal__body,
  .tl-modal__foot {
    padding-left: 18px;
    padding-right: 18px;
  }
}
</style>

<!-- Подложка-контейнер и анимации окна: элементы Reka вне scoped-области. -->
<style>
.tl-dialog {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  overflow-y: auto;
}
.tl-dialog--top {
  align-items: flex-start;
  padding-top: 6vh;
}
.tl-dialog--right,
.tl-dialog--left,
.tl-dialog--full {
  align-items: stretch;
  padding: 0;
}
.tl-dialog--right {
  justify-content: flex-end;
}
.tl-dialog--left {
  justify-content: flex-start;
}

.tl-modal[data-state='open'] {
  animation: tl-modal-in 0.2s var(--tl-ease);
}
.tl-modal[data-state='closed'] {
  animation: tl-modal-out 0.14s ease-in forwards;
}
.tl-modal--right[data-state='open'] {
  animation: tl-side-in-right 0.24s var(--tl-ease);
}
.tl-modal--right[data-state='closed'] {
  animation: tl-side-out-right 0.16s ease-in forwards;
}
.tl-modal--left[data-state='open'] {
  animation: tl-side-in-left 0.24s var(--tl-ease);
}
.tl-modal--left[data-state='closed'] {
  animation: tl-side-out-left 0.16s ease-in forwards;
}
@media (prefers-reduced-motion: reduce) {
  .tl-modal[data-state] {
    animation-duration: 1ms !important;
  }
}
</style>
