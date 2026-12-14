// Делит атрибуты поля набора Tl*: class и style — на внешнюю обёртку
// (чтобы `class="tl-span-2"` или отступы работали как у блока), всё остальное
// (placeholder, maxlength, autocomplete, обработчики) — на сам <input>.
import { computed, useAttrs } from 'vue'
export function useTlAttrs() {
  const attrs = useAttrs()

  const rootAttrs = computed(() => ({ class: attrs.class, style: attrs.style }))
  const controlAttrs = computed(() => {
    const { class: _c, style: _s, ...rest } = attrs
    return rest
  })

  return { attrs, rootAttrs, controlAttrs }
}
