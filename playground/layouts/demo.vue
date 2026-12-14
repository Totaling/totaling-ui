<template>
  <!-- Каркас набросков экранов: отступы как у рабочей области кабинета. -->
  <div class="demo tl-root">
    <NuxtLink to="/" class="demo__back">← к набору компонентов</NuxtLink>
    <slot />
  </div>
</template>

<style scoped>
.demo {
  max-width: 1440px;
  margin: 0 auto;
  padding: 16px 28px 64px;
}
.demo__back {
  display: inline-block;
  margin-bottom: 12px;
  font-size: 13px;
  color: var(--tl-ink-3);
  text-decoration: none;
}
.demo__back:hover {
  color: var(--tl-brand-ink);
}
</style>
