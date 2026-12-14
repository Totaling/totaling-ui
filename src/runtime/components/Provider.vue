<script setup lang="ts">
// Обёртка приложения для набора Tl* — ставится один раз в app.vue вокруг всего:
//   <TlProvider>
//     <NuxtLayout><NuxtPage /></NuxtLayout>
//   </TlProvider>
// Внутри — общая задержка подсказок (TlTooltip без неё не работает) и место для тостов.
//   toaster  false — не показывать тосты (если в приложении ещё свои, например vue-toastification)
import { TooltipProvider } from 'reka-ui'
import TlToaster from './Toaster.vue'

withDefaults(defineProps<{ toaster?: boolean }>(), { toaster: true })
</script>

<template>
  <TooltipProvider :delay-duration="300" :skip-delay-duration="200">
    <slot />
    <TlToaster v-if="toaster" />
  </TooltipProvider>
</template>
