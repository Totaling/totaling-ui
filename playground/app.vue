<template>
  <TlProvider>
    <div class="kit-app">
      <NuxtPage />
    </div>
  </TlProvider>
</template>

<style>
html,
body {
  margin: 0;
}
.kit-app {
  min-height: 100vh;
  background: var(--tl-app);
}
</style>
