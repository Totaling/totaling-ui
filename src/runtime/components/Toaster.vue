<script setup lang="ts">
// Место для тостов. Обычно не нужен отдельно: уже внутри <TlProvider> в app.vue.
// Показать тост — useTlToast() (или useToast() при опции модуля toastAlias).
// Внизу по центру, как в прототипе; одновременно не больше трёх, 5 с,
// пауза при наведении, закрытие кликом или смахиванием вниз.
import TlToastList from './ToastList.vue'
import { ToastProvider, ToastViewport } from 'reka-ui'
import { tlToastManager } from '../composables/useTlToast'
</script>

<template>
  <ToastProvider
    :toast-manager="tlToastManager"
    :duration="5000"
    :limit="3"
    swipe-direction="down"
    label="Уведомление"
  >
    <TlToastList />
    <ToastViewport class="tl-toasts" label="Уведомления ({hotkey})" />
  </ToastProvider>
</template>
