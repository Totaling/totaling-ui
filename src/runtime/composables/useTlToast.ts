import { createToastManager } from 'reka-ui'

// Тосты набора Tl*: короткое сообщение внизу по центру, как в прототипе.
//   const toast = useTlToast()   (в приложении можно звать и useToast — см. опцию модуля toastAlias)
//   toast.success('Сохранено') · toast.error('…') · toast.warning('…') · toast.info('…')
//
// Работает и вне компонентов (плагины, слой api/*): менеджер один на приложение,
// показывает тосты <TlProvider> в app.vue (Reka UI Toast). Ошибки и предупреждения
// экранный чтец объявляет сразу, остальное — когда освободится.
export type TlToastKind = 'success' | 'error' | 'warning' | 'info'

export const tlToastManager = createToastManager()

function show(kind: TlToastKind, text: string) {
  return tlToastManager.add({
    description: String(text),
    status: kind,
    type: kind === 'error' || kind === 'warning' ? 'foreground' : 'background',
  })
}

const toast = {
  success: (text: string) => show('success', text),
  error: (text: string) => show('error', text),
  warning: (text: string) => show('warning', text),
  info: (text: string) => show('info', text),
  /** Закрыть все тосты. */
  clear: () => tlToastManager.close(),
}

export const useTlToast = () => toast
