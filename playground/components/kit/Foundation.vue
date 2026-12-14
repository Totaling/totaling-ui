<script setup lang="ts">
import { TL_COLORS, TL_DENSITIES, TL_RADII, TL_SURFACES } from '@totaling/ui/runtime'

// Шкалы палитры: шаги и их роль (см. шапку tl-tokens.css).
const hues = ['brand', 'neutral', 'green', 'amber', 'red', 'blue'] as const
const steps = [50, 100, 150, 200, 300, 500, 600, 700, 800] as const
const stepRole: Record<number, string> = {
  50: 'wash',
  100: 'soft',
  150: 'soft-h',
  200: 'line',
  300: 'line-h',
  500: 'solid',
  600: 'solid-h',
  700: 'text',
  800: 'ink',
}

const tokens = [
  ['--tl-ink', 'ink'],
  ['--tl-ink-2', 'ink-2'],
  ['--tl-ink-3', 'ink-3'],
  ['--tl-ink-4', 'ink-4'],
  ['--tl-line-strong', 'line-strong'],
  ['--tl-line', 'line'],
  ['--tl-line-2', 'line-2'],
  ['--tl-app', 'app'],
  ['--tl-head', 'head'],
  ['--tl-soft', 'soft'],
  ['--tl-active', 'active'],
  ['--tl-card', 'card'],
]
const radii = [
  ['--tl-r-xs', 'xs · 6', 'метки'],
  ['--tl-r-sm', 'sm · 8', 'малые кнопки'],
  ['--tl-r-md', 'md · 10', 'кнопки, поля'],
  ['--tl-r-lg', 'lg · 12', 'меню, плитки'],
  ['--tl-r', 'r · 14', 'панели'],
  ['--tl-r-modal', 'modal · 16', 'модалки'],
  ['--tl-r-pill', 'pill', 'фишки'],
]
const shadows = [
  ['--tl-sh', 'sh', 'карточки, панели'],
  ['--tl-sh-raise', 'sh-raise', 'бегунок, сегмент'],
  ['--tl-sh-pop', 'sh-pop', 'меню, выпадашки'],
  ['--tl-sh-toast', 'sh-toast', 'тост, плав. панель'],
  ['--tl-sh-modal', 'sh-modal', 'модалки'],
]
const iconSizes = [14, 16, 18, 20, 24]
const paints = ['solid', 'soft', 'outline', 'ghost'] as const

// Контраст текста на заливке (шаг 500) — считается из живых CSS-переменных.
const contrast = ref<Record<string, { hex: string; white: number; ink: number }>>({})
function lum(hex: string) {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const l = v.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * l[0]! + 0.7152 * l[1]! + 0.0722 * l[2]!
}
function ratio(a: string, b: string) {
  const x = lum(a)
  const y = lum(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
onMounted(() => {
  const cs = getComputedStyle(document.documentElement)
  const ink = cs.getPropertyValue('--tl-ink').trim()
  const out: typeof contrast.value = {}
  for (const h of hues) {
    const hex = cs.getPropertyValue(`--tl-${h}-500`).trim()
    if (/^#[0-9a-f]{6}$/i.test(hex) && /^#[0-9a-f]{6}$/i.test(ink)) {
      out[h] = { hex, white: ratio(hex, '#ffffff'), ink: ratio(hex, ink) }
    }
  }
  contrast.value = out
})
</script>

<template>
  <div>
    <KitDemo title="Палитра" prop="--tl-{цвет}-{шаг}" note="заливка — 500, наведение — 600, текст и суммы — 700; мягкий фон и рамки — 50…300">
      <div class="kf-scale">
        <div class="kf-scale__row kf-scale__row--head">
          <span />
          <span v-for="st in steps" :key="st">{{ st }}<i>{{ stepRole[st] }}</i></span>
          <span>текст на 500</span>
        </div>
        <div v-for="h in hues" :key="h" class="kf-scale__row">
          <b>{{ h }}</b>
          <span v-for="st in steps" :key="st" class="kf-scale__sw" :style="{ background: `var(--tl-${h}-${st})` }" />
          <span class="kf-scale__cr">
            <template v-if="contrast[h]">
              <em v-if="h === 'amber'" :class="{ 'kf-low': contrast[h]!.ink < 4.5 }">тёмный {{ contrast[h]!.ink.toFixed(1) }}</em>
              <em v-else :class="{ 'kf-low': contrast[h]!.white < 4.5 }">белый {{ contrast[h]!.white.toFixed(1) }}</em>
            </template>
          </span>
        </div>
      </div>
    </KitDemo>

    <KitDemo title="Текст, линии, поверхности" prop="--tl-*" note="линии — как в прототипе: line #E5E2EF, line-2 #F0EDF7, line-strong #CFC9E2">
      <div class="kf-sw">
        <div v-for="[v, n] in tokens" :key="v" class="kf-sw__i">
          <span :style="{ background: `var(${v})` }" />
          <b>{{ n }}</b>
        </div>
      </div>
    </KitDemo>

    <KitDemo title="Цвета набора" prop="color" note="заливка, мягкий фон, рамка, «едва заметный» — шаги шкалы">
      <KitMatrix :rows="paints" :cols="TL_COLORS" row-title="заливка">
        <template #default="{ row, col }">
          <span class="kf-chip" :class="tlPaint(col, row, false)">Aa</span>
        </template>
      </KitMatrix>
    </KitDemo>

    <KitDemo title="Шрифты" note="Golos Text — интерфейс, IBM Plex Mono — суммы, номера, даты">
      <div class="kf-type">
        <div style="font-size: 38px; font-weight: 600; letter-spacing: -0.03em">Заголовок 38</div>
        <div style="font-size: 30px; font-weight: 600; letter-spacing: -0.025em">Заголовок экрана 30</div>
        <div style="font-size: 21px; font-weight: 600">Заголовок окна 21</div>
        <div style="font-size: 17px; font-weight: 600">Заголовок панели 17</div>
        <div style="font-size: 15px">Основной текст 15 — Касса за смену, учебные и учебники</div>
        <div style="font-size: 13px; color: var(--tl-ink-3)">Вторичный текст 13 — автор, срок, филиал</div>
        <div style="font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--tl-ink-2)">
          Подпись раздела 11
        </div>
        <div class="tl-num" style="font-size: 29px">12 450,00 ₴ · ПР-000231 · 11.11.2026</div>
      </div>
    </KitDemo>

    <KitDemo title="Поверхности блоков" prop="surface" note="панели, плитки, листы, модалки" bg="app">
      <div class="kf-boxes">
        <div v-for="s in TL_SURFACES" :key="s" class="kf-box" :class="tlBox({ surface: s, color: 'brand' })">
          <b>{{ s }}</b><span>текст</span>
        </div>
      </div>
    </KitDemo>

    <KitDemo title="Тени" prop="--tl-sh-* · elevation 0–3" note="elevation: 0 нет · 1 sh · 2 sh-pop · 3 sh-modal" bg="app">
      <div class="kf-boxes">
        <div v-for="[v, n, hint] in shadows" :key="v" class="kf-box kf-box--sh" :style="{ boxShadow: `var(${v})` }">
          <b>{{ n }}</b><span>{{ hint }}</span>
        </div>
      </div>
    </KitDemo>

    <KitDemo title="Скругления" prop="--tl-r-*" note="только шкала прототипа; у блоков проп radius: none · sm · md (14, модалка — 16)" bg="app">
      <div class="kf-boxes">
        <div v-for="[v, n, hint] in radii" :key="v" class="kf-box kf-box--r" :style="{ borderRadius: `var(${v})` }">
          <b>{{ n }}</b><span>{{ hint }}</span>
        </div>
      </div>
      <div class="kf-boxes kf-mt">
        <div v-for="r in TL_RADII" :key="r" class="kf-box" :class="tlBox({ surface: 'flat', radius: r })">
          <b>radius {{ r }}</b>
        </div>
      </div>
    </KitDemo>

    <KitDemo title="Фокус" prop="--tl-ring" note="мягкое кольцо 3px вместо обводки; Tab по кнопкам" bg="white">
      <div class="tl-row">
        <TlButton>Обычная</TlButton>
        <TlButton color="brand" variant="solid">Главная</TlButton>
        <TlIconButton icon="mdi-pencil-outline" label="Изменить" />
        <span class="kf-ring">так выглядит кольцо</span>
      </div>
    </KitDemo>

    <KitDemo title="Иконки" prop="TlIcon · size" note="MDI без Vuetify; по умолчанию 1.5em от шрифта родителя, у TlIconButton — 1.2em" bg="white">
      <div class="tl-row kf-icons">
        <span v-for="sz in iconSizes" :key="sz" class="kf-icon">
          <TlIcon icon="mdi-calendar-blank-outline" :size="sz" />
          <TlIcon icon="mdi-account-outline" :size="sz" />
          <TlIcon icon="mdi-cash-multiple" :size="sz" />
          <b>{{ sz }}</b>
        </span>
      </div>
    </KitDemo>

    <KitDemo title="Плотность" prop="density" note="внутренние отступы панелей, строк, таблиц" bg="app">
      <div class="kf-boxes">
        <div v-for="d in TL_DENSITIES" :key="d" class="kf-box kf-box--pad" :class="tlBox({ surface: 'flat', density: d })">
          <b>{{ d }}</b>
        </div>
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.kf-sw {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 10px;
}
.kf-sw__i {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.kf-sw__i span {
  height: 40px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r-md);
}
.kf-sw__i b {
  font-family: var(--tl-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--tl-ink-2);
}
.kf-chip {
  display: inline-grid;
  place-items: center;
  width: 64px;
  height: 34px;
  /* без цвета — его задаёт класс tl-paint-* */
  border-width: 1px;
  border-style: solid;
  border-radius: var(--tl-r-sm);
  font-weight: 600;
}
.kf-type {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.kf-boxes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 14px;
}
.kf-box {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 74px;
  padding: 12px 14px;
  border-radius: var(--tl-box-rad, var(--tl-r));
  font-size: 13px;
}
.kf-box--sh,
.kf-box--r {
  background: var(--tl-card);
  border: 1px solid var(--tl-line);
}
.kf-box--sh {
  border-color: transparent;
}
.kf-mt {
  margin-top: 14px;
}
.kf-scale {
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-x: auto;
}
.kf-scale__row {
  display: grid;
  grid-template-columns: 76px repeat(9, minmax(44px, 1fr)) 150px;
  gap: 6px;
  align-items: center;
}
.kf-scale__row > b {
  font-family: var(--tl-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--tl-ink-2);
}
.kf-scale__row--head span {
  display: flex;
  flex-direction: column;
  font-family: var(--tl-mono);
  font-size: 11.5px;
  color: var(--tl-ink-3);
}
.kf-scale__row--head i {
  font-style: normal;
  font-size: 10.5px;
  opacity: 0.8;
}
.kf-scale__sw {
  height: 36px;
  border-radius: var(--tl-r-sm);
  box-shadow: inset 0 0 0 1px rgba(25, 21, 49, 0.06);
}
.kf-scale__cr {
  display: flex;
  gap: 8px;
  font-family: var(--tl-mono);
  font-size: 11.5px;
  color: var(--tl-ink-2);
}
.kf-scale__cr em {
  font-style: normal;
}
.kf-low {
  color: var(--tl-amber-700);
}
.kf-ring {
  padding: 8px 14px;
  border: 1px solid var(--tl-brand);
  border-radius: var(--tl-r-md);
  box-shadow: var(--tl-ring);
  font-size: 13px;
  color: var(--tl-ink-2);
}
.kf-icons {
  gap: 22px;
}
.kf-icon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--tl-ink-2);
}
.kf-icon b {
  font-family: var(--tl-mono);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--tl-ink-3);
}
.kf-box b {
  font-family: var(--tl-mono);
  font-weight: 500;
}
.kf-box span {
  color: var(--tl-ink-3);
}
.kf-box--pad {
  padding: var(--tl-pad-y) var(--tl-pad-x);
  min-height: 0;
}
</style>
