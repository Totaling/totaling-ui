<script setup lang="ts">
// Подзаголовок внутри раздела витрины: «Панель <code>TlPanel</code>».
defineProps<{ code?: string | string[] }>()
</script>

<template>
  <h3 class="kit-h">
    <slot />
    <template v-if="code">
      <code v-for="c in Array.isArray(code) ? code : [code]" :key="c">{{ c }}</code>
    </template>
  </h3>
</template>

<style scoped>
.kit-h {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 30px 0 0;
  font-size: 16px;
  font-weight: 600;
}
.kit-h:first-child {
  margin-top: 6px;
}
.kit-h code {
  padding: 1px 6px;
  border-radius: var(--tl-r-xs);
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-family: var(--tl-mono);
  font-size: 13px;
  font-weight: 500;
}
</style>
