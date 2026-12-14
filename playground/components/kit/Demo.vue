<script setup lang="ts">
// Блок витрины /ui-kit: заголовок варианта, строка-пояснение с пропсом, содержимое.
// Только для витрины — в экранах кабинета не используется.
defineProps<{
  title: string
  /** Какой проп показывает блок: `variant`, `size`… */
  prop?: string
  note?: string
  /** Тёмная/серая подложка под примером — чтобы видеть светлые варианты. */
  bg?: 'none' | 'app' | 'white'
}>()
</script>

<template>
  <div class="kit-demo">
    <div class="kit-demo__head">
      <h4>{{ title }}</h4>
      <code v-if="prop">{{ prop }}</code>
      <span v-if="note" class="kit-demo__note">{{ note }}</span>
    </div>
    <div class="kit-demo__body" :class="bg ? `kit-demo__body--${bg}` : ''">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.kit-demo {
  margin-top: 22px;
}
.kit-demo__head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin-bottom: 10px;
}
.kit-demo__head h4 {
  margin: 0;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--tl-ink);
}
.kit-demo__head code {
  padding: 1px 6px;
  border-radius: var(--tl-r-xs);
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-family: var(--tl-mono);
  font-size: 12px;
}
.kit-demo__note {
  font-size: 13px;
  color: var(--tl-ink-3);
}
.kit-demo__body--white {
  padding: 18px 20px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r);
  background: var(--tl-card);
}
.kit-demo__body--app {
  padding: 18px 20px;
  border: 1px dashed var(--tl-line-strong);
  border-radius: var(--tl-r);
}
</style>
