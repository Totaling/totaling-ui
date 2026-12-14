<script setup lang="ts">
// Журнал событий: история задачи, изменения в личном деле, аудит.
//   variant  plain (точки и разделители, как в прототипе) | line (точки на вертикальной линии)
//            | cards (каждое событие — карточка)
//   size     sm | md
//   color    цвет ключевых событий (по умолч. brand)
// У события: title, time, comment, diff {from, to}, key, color, icon.
// Слот item — своя разметка заголовка: <template #item="{ item }">…</template>.
import TlIcon from './Icon.vue'
import type { TlTimelineItem } from '../utils/tlTypes'
import type { TlColor } from '../utils/tlVariant'

withDefaults(
  defineProps<{
    items: TlTimelineItem[]
    variant?: 'plain' | 'line' | 'cards'
    size?: 'sm' | 'md'
    color?: TlColor
  }>(),
  { variant: 'plain', size: 'md', color: 'brand' },
)
</script>

<template>
  <ol class="tl-log" :class="[`tl-log--${variant}`, `tl-log--${size}`]">
    <li
      v-for="it in items"
      :key="it.id"
      class="tl-log__item"
      :class="[it.color ? `tl-c-${it.color} tl-log__item--key` : it.key ? `tl-c-${color} tl-log__item--key` : '', { 'tl-log__item--ic': it.icon }]"
    >
      <span class="tl-log__mark" aria-hidden="true">
        <TlIcon v-if="it.icon" :icon="it.icon" />
      </span>
      <div class="tl-log__b">
        <div class="tl-log__h"><slot name="item" :item="it">{{ it.title }}</slot></div>
        <div class="tl-log__t">{{ it.time }}</div>
        <div v-if="it.diff" class="tl-log__diff"><s>{{ it.diff.from }}</s> → {{ it.diff.to }}</div>
        <div v-if="it.comment" class="tl-log__c">{{ it.comment }}</div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.tl-log {
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.tl-log__item {
  position: relative;
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--tl-line-2);
}
.tl-log__item:last-child {
  border-bottom: none;
}
.tl-log--sm .tl-log__item {
  padding: 9px 0;
  gap: 11px;
}
.tl-log__mark {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  flex: none;
  width: 8px;
  height: 8px;
  margin-top: 7px;
  border-radius: 50%;
  background: var(--tl-line-strong);
}
.tl-log__item--key .tl-log__mark {
  background: var(--c-solid);
}
.tl-log__item--ic .tl-log__mark {
  width: 26px;
  height: 26px;
  margin-top: 0;
  background: var(--tl-soft);
  color: var(--tl-ink-2);
  font-size: 15px;
}
.tl-log__item--ic.tl-log__item--key .tl-log__mark {
  background: var(--c-soft);
  color: var(--c-ink);
}
.tl-log__b {
  flex: 1;
  min-width: 0;
}
.tl-log__h {
  font-size: 14.5px;
}
.tl-log--sm .tl-log__h {
  font-size: 13.5px;
}
.tl-log__h :deep(b) {
  font-weight: 600;
}
.tl-log__t {
  margin-top: 3px;
  font-size: 13px;
  color: var(--tl-ink-3);
}
.tl-log--sm .tl-log__t {
  font-size: 12px;
  margin-top: 1px;
}
.tl-log__diff {
  margin-top: 5px;
  font-family: var(--tl-mono);
  font-size: 13px;
  color: var(--tl-ink-2);
}
.tl-log__diff s {
  color: var(--tl-ink-3);
}
.tl-log__c {
  margin-top: 8px;
  padding: 9px 13px;
  border-radius: var(--tl-r-sm);
  background: var(--tl-head);
  font-size: 14.5px;
  color: var(--tl-ink-2);
}

/* line — вертикальная линия через точки */
.tl-log--line .tl-log__item {
  border-bottom: none;
}
.tl-log--line .tl-log__item::before {
  content: '';
  position: absolute;
  left: 3.5px;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--tl-line);
}
.tl-log--line .tl-log__item:first-child::before {
  top: 18px;
}
.tl-log--line .tl-log__item:last-child::before {
  bottom: calc(100% - 18px);
}
.tl-log--line .tl-log__item--ic::before {
  left: 12.5px;
}
.tl-log--line .tl-log__mark {
  box-shadow: 0 0 0 3px var(--tl-card);
}

/* cards — каждое событие отдельной карточкой */
.tl-log--cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.tl-log--cards .tl-log__item {
  padding: 12px 14px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r-lg);
  background: var(--tl-card);
}
.tl-log--cards .tl-log__item--key {
  border-color: var(--c-line);
  background: var(--c-wash);
}
</style>
