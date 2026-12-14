<script setup lang="ts">
// Витрина набора компонентов Tl* (@totaling/ui): каждый компонент во всех
// вариантах — цвет, заливка, размер, форма, поверхность, плотность, состояния.
// Разделы лежат в playground/components/kit/*. Запуск: npm run dev.
import KitFoundation from '~/components/kit/Foundation.vue'
import KitButtons from '~/components/kit/Buttons.vue'
import KitLabels from '~/components/kit/Labels.vue'
import KitMetrics from '~/components/kit/Metrics.vue'
import KitPanels from '~/components/kit/Panels.vue'
import KitTables from '~/components/kit/Tables.vue'
import KitSwitchers from '~/components/kit/Switchers.vue'
import KitForms from '~/components/kit/Forms.vue'
import KitOverlays from '~/components/kit/Overlays.vue'
import KitDocuments from '~/components/kit/Documents.vue'
import KitFeedback from '~/components/kit/Feedback.vue'

useHead({ title: 'Набор компонентов' })

const sections = [
  { id: 'foundation', title: 'Основа', lead: 'Токены, цвета, шрифты, поверхности, тени, скругления, плотность.', is: KitFoundation },
  { id: 'buttons', title: 'Кнопки', lead: 'TlButton, TlIconButton, TlQuickAction.', is: KitButtons },
  { id: 'labels', title: 'Метки и суммы', lead: 'Бейджи, пометки, счётчики, статусы, точки, суммы, аватары.', is: KitLabels },
  { id: 'metrics', title: 'Показатели', lead: 'Плитки KPI и цифр для сводок.', is: KitMetrics },
  { id: 'panels', title: 'Шапка и панели', lead: 'Заголовок экрана и контейнеры блоков.', is: KitPanels },
  { id: 'tables', title: 'Таблицы и списки', lead: 'Таблица, строка списка, пары «ключ — значение».', is: KitTables },
  { id: 'switchers', title: 'Переключатели', lead: 'Вкладки, фишки, сегменты, карточки выбора.', is: KitSwitchers },
  { id: 'forms', title: 'Формы', lead: 'Поля, списки, поиск, флажки, переключатели, радио.', is: KitForms },
  { id: 'overlays', title: 'Окна и меню', lead: 'Окна, подтверждения, списки, панели у кнопки, меню, подсказки, тосты.', is: KitOverlays },
  { id: 'documents', title: 'Документы', lead: 'Лист, разделы, чек, файлы, панель действий.', is: KitDocuments },
  { id: 'feedback', title: 'Пояснения и загрузка', lead: 'Пояснения, пустые состояния, журнал, прогресс, заглушки.', is: KitFeedback },
]

// ?only=forms — показать один раздел (удобно для ссылок и скриншотов).
const route = useRoute()
const shown = computed(() => {
  const only = String(route.query.only ?? '')
  return only ? sections.filter((s) => s.id === only) : sections
})

const active = ref(sections[0]!.id)

function go(id: string) {
  if (route.query.only) {
    navigateTo({ query: { only: id } })
    active.value = id
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  active.value = id
}

let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (vis[0]) active.value = vis[0].target.id
    },
    { rootMargin: '0px 0px -70% 0px' },
  )
  sections.forEach((s) => {
    const el = document.getElementById(s.id)
    if (el) observer!.observe(el)
  })
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="kit tl-root">
    <nav class="kit__nav" aria-label="Разделы витрины">
      <div class="kit__brand">
        <b>Totaling</b>
        <span>набор компонентов</span>
      </div>
      <a
        v-for="s in sections"
        :key="s.id"
        :href="`#${s.id}`"
        :class="{ 'kit__nav-on': active === s.id }"
        @click.prevent="go(s.id)"
      >
        {{ s.title }}
      </a>
      <div class="kit__group">Наброски экранов</div>
      <NuxtLink to="/demo/stock">Склад — остатки</NuxtLink>
      <NuxtLink to="/demo/journals">Журналы</NuxtLink>
      <div class="kit__foot">
        @totaling/ui<br />
        COMPONENTS.md — правила и примеры
      </div>
    </nav>

    <main class="kit__main">
      <header v-if="shown.length > 1" class="kit__top">
        <h1>Набор компонентов</h1>
        <p>
          Заготовки интерфейса кабинета по макету handoff. У каждого компонента — общие оси вариантов:
          <code>color</code>, <code>variant</code>, <code>size</code>, <code>shape</code>, для блоков —
          <code>surface</code>, <code>elevation</code>, <code>radius</code>, <code>density</code>.
          Данные на странице демонстрационные.
        </p>
      </header>

      <section v-for="s in shown" :id="s.id" :key="s.id" class="kit__sec">
        <h2>{{ s.title }}</h2>
        <p class="kit__lead">{{ s.lead }}</p>
        <component :is="s.is" />
      </section>
    </main>
  </div>
</template>

<style scoped>
.kit {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  min-height: 100vh;
  font-family: var(--tl-font);
  color: var(--tl-ink);
}
.kit__nav {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  height: 100vh;
  overflow-y: auto;
  padding: 22px 14px;
  border-right: 1px solid var(--tl-line);
  background: var(--tl-card);
}
.kit__brand {
  display: flex;
  flex-direction: column;
  margin: 0 10px 18px;
}
.kit__brand b {
  font-size: 18px;
  letter-spacing: -0.02em;
  color: var(--tl-brand);
}
.kit__brand span {
  font-size: 12.5px;
  color: var(--tl-ink-3);
}
.kit__nav a {
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 14px;
  color: var(--tl-ink-2);
  text-decoration: none;
}
.kit__nav a:hover {
  background: var(--tl-soft);
  color: var(--tl-ink);
}
.kit__nav a.kit__nav-on {
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-weight: 600;
}
.kit__group {
  margin: 18px 10px 4px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--tl-ink-3);
}
.kit__foot {
  margin: auto 10px 0;
  padding-top: 16px;
  font-family: var(--tl-mono);
  font-size: 11px;
  line-height: 1.5;
  color: var(--tl-ink-3);
}
.kit__main {
  min-width: 0;
  max-width: 1280px;
  padding: 30px 40px 120px;
}
.kit__top h1 {
  margin: 0;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.025em;
}
.kit__top p {
  max-width: 820px;
  margin: 8px 0 0;
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--tl-ink-2);
}
.kit code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-family: var(--tl-mono);
  font-size: 12.5px;
}
.kit__sec {
  margin-top: 48px;
  padding-top: 26px;
  border-top: 1px solid var(--tl-line);
  scroll-margin-top: 16px;
}
.kit__sec h2 {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.kit__lead {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--tl-ink-3);
}
@media (max-width: 900px) {
  .kit {
    grid-template-columns: 1fr;
  }
  .kit__nav {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
    height: auto;
    border-right: 0;
    border-bottom: 1px solid var(--tl-line);
  }
  .kit__brand,
  .kit__foot {
    display: none;
  }
  .kit__main {
    padding: 20px 16px 80px;
  }
}
</style>
