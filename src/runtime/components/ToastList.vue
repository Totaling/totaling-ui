<script setup lang="ts">
// Служебная часть TlToaster: сами тосты (useToastManager работает только внутри
// ToastProvider). Отдельно не используется.
import { computed } from 'vue'
import TlIcon from './Icon.vue'
import { ToastDescription, ToastRoot, useToastManager } from 'reka-ui'

const { toasts, close } = useToastManager()
// у Reka новые первыми; рисуем новые снизу — ближе к краю экрана
const list = computed(() => [...toasts.value].reverse())

const ICONS: Record<string, string> = {
  success: 'mdi-check-circle',
  error: 'mdi-alert-circle',
  warning: 'mdi-alert',
  info: 'mdi-information',
}
</script>

<template>
  <ToastRoot v-for="t in list" :key="t.id" :toast="t" class="tl-toast" @click="close(t.id)">
    <TlIcon :icon="ICONS[t.status ?? 'info'] ?? 'mdi-information'" class="tl-toast__ic" />
    <ToastDescription class="tl-toast__text" />
  </ToastRoot>
</template>
