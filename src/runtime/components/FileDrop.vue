<script setup lang="ts">
// Загрузка файлов (.hr-drop, .hr-file, #sk .filebox): плашки уже
// прикреплённых файлов и зона «Перетащите или выберите файл».
// Сам компонент файлы никуда не отправляет — отдаёт их событием add,
// загрузку делает страница через $api.
//
//   <TlFileDrop :files="docs" accept=".jpg,.png,.pdf" :max-mb="10"
//               @add="upload" @open="preview" @remove="askRemove" />
//
// Варианты:
//   layout  inline (плашки и зона в одну строку, как в прототипе)
//           | area (большая зона на всю ширину, файлы списком под ней)
//   size    sm | md | lg — высота зоны и плашек
//   color   цвет зоны при наведении / перетаскивании и значков файлов
//   readonly — только просмотр: без зоны и крестиков
import { ref } from 'vue'
import TlIcon from './Icon.vue'
import type { TlFileItem } from '../utils/tlTypes'
import type { TlColor } from '../utils/tlVariant'

const props = withDefaults(
  defineProps<{
    files?: TlFileItem[]
    accept?: string
    multiple?: boolean
    maxMb?: number
    /** Текст зоны выбора. */
    text?: string
    disabled?: boolean
    readonly?: boolean
    layout?: 'inline' | 'area'
    size?: 'sm' | 'md' | 'lg'
    color?: TlColor
  }>(),
  {
    files: () => [],
    multiple: true,
    maxMb: 10,
    text: 'Перетащите файл или выберите на компьютере',
    layout: 'inline',
    size: 'md',
    color: 'brand',
  },
)

const emit = defineEmits<{
  add: [files: File[]]
  open: [file: TlFileItem]
  remove: [file: TlFileItem]
  /** Файлы, отклонённые по размеру. */
  reject: [files: File[]]
}>()

const input = ref<HTMLInputElement>()
const over = ref(false)

function ext(name: string) {
  const e = name.split('.').pop()
  return e && e !== name ? e.slice(0, 4).toUpperCase() : 'FILE'
}

function take(list: FileList | null | undefined) {
  if (!list?.length) return
  const all = Array.from(list)
  const limit = props.maxMb * 1024 * 1024
  const ok = all.filter((f) => f.size <= limit)
  const bad = all.filter((f) => f.size > limit)
  if (ok.length) emit('add', ok)
  if (bad.length) emit('reject', bad)
  if (input.value) input.value.value = ''
}

function onDrop(e: DragEvent) {
  over.value = false
  if (!props.disabled) take(e.dataTransfer?.files)
}
</script>

<template>
  <div class="tl-files" :class="[`tl-c-${color}`, `tl-files--${layout}`, `tl-files--${size}`]">
    <div v-for="f in files" :key="f.id" class="tl-file">
      <button type="button" class="tl-file__b" @click="emit('open', f)">
        <span class="tl-file__ic">{{ ext(f.name) }}</span>
        <span class="tl-file__txt">
          <span class="tl-file__name">{{ f.name }}</span>
          <span v-if="f.meta" class="tl-file__meta">{{ f.meta }}</span>
        </span>
      </button>
      <button
        v-if="!readonly"
        type="button"
        class="tl-file__x"
        :aria-label="`Удалить ${f.name}`"
        :disabled="disabled"
        @click="emit('remove', f)"
      >
        <TlIcon icon="mdi-close" size="14" />
      </button>
    </div>

    <button
      v-if="!readonly"
      type="button"
      class="tl-drop"
      :class="{ 'tl-drop--over': over }"
      :disabled="disabled"
      @click="input?.click()"
      @dragover.prevent="over = true"
      @dragleave="over = false"
      @drop.prevent="onDrop"
    >
      <TlIcon :icon="layout === 'area' ? 'mdi-tray-arrow-up' : 'mdi-paperclip'" class="tl-drop__ic" />
      <span>
        {{ text }}
        <small>до {{ maxMb }} МБ<template v-if="accept"> · {{ accept.replaceAll(',', ', ') }}</template></small>
      </span>
    </button>
    <input
      ref="input"
      type="file"
      class="tl-drop__input"
      :accept="accept"
      :multiple="multiple"
      tabindex="-1"
      aria-hidden="true"
      @change="take(($event.target as HTMLInputElement).files)"
    />
  </div>
</template>

<style scoped>
.tl-files {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-family: var(--tl-font);
}
.tl-file {
  position: relative;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r-lg);
  background: var(--tl-card);
}
.tl-file__b {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 34px 9px 11px;
  border: none;
  border-radius: var(--tl-r-lg);
  background: none;
  color: var(--tl-ink);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}
.tl-file__b:hover {
  background: var(--tl-head);
}
.tl-file__ic {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: var(--tl-r-sm);
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-size: 11px;
  font-weight: 600;
}
.tl-file__txt {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.tl-file__name {
  font-size: 13.5px;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tl-file__meta {
  font-size: 12px;
  color: var(--tl-ink-3);
}
.tl-file__x {
  position: absolute;
  top: 4px;
  right: 4px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: var(--tl-r-xs);
  background: none;
  color: var(--tl-ink-3);
  cursor: pointer;
}
.tl-file__x:hover:not(:disabled) {
  background: var(--tl-red-bg);
  color: var(--tl-red);
}
.tl-drop {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 56px;
  padding: 8px 18px;
  border: 1px dashed var(--tl-line-strong);
  border-radius: var(--tl-r-lg);
  background: var(--tl-card);
  color: var(--tl-ink-3);
  font-family: inherit;
  font-size: 13.5px;
  text-align: left;
  cursor: pointer;
  transition: 0.14s;
}
.tl-drop small {
  display: block;
  font-size: 12px;
}
.tl-drop:hover:not(:disabled),
.tl-drop--over {
  border-color: var(--tl-brand);
  background: var(--tl-brand-3);
  color: var(--tl-brand-ink);
}
.tl-drop:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.tl-drop__input {
  display: none;
}
.tl-drop__ic {
  font-size: 18px;
}

/* цвета */
.tl-file__ic {
  background: var(--c-soft);
  color: var(--c-ink);
}
.tl-drop:hover:not(:disabled),
.tl-drop--over {
  border-color: var(--c-solid);
  background: var(--c-wash);
  color: var(--c-ink);
}

/* размеры */
.tl-files--sm .tl-drop {
  min-height: 40px;
  padding: 4px 12px;
  font-size: 12.5px;
}
.tl-files--sm .tl-file__b {
  padding: 5px 30px 5px 7px;
}
.tl-files--sm .tl-file__ic {
  width: 28px;
  height: 28px;
  font-size: 10px;
}
.tl-files--lg .tl-drop {
  min-height: 72px;
  padding: 12px 22px;
  font-size: 14.5px;
}

/* area — большая зона сверху, файлы под ней */
.tl-files--area {
  flex-direction: column;
  align-items: stretch;
}
.tl-files--area .tl-drop {
  order: -1;
  flex-direction: column;
  justify-content: center;
  min-height: 140px;
  text-align: center;
  border-radius: var(--tl-r);
}
.tl-files--area.tl-files--sm .tl-drop {
  min-height: 96px;
}
.tl-files--area.tl-files--lg .tl-drop {
  min-height: 200px;
}
.tl-files--area .tl-drop__ic {
  font-size: 30px;
}
.tl-files--area .tl-file__name {
  max-width: none;
}
</style>
