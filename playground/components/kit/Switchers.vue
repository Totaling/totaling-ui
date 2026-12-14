<script setup lang="ts">
import type { TlOption } from '@totaling/ui/types'
import { TL_SHAPES, TL_SIZES } from '@totaling/ui/runtime'

const tabItems: TlOption<string>[] = [
  { value: 'all', label: 'Все', count: 148 },
  { value: 'debt', label: 'Должники', count: 23 },
  { value: 'trial', label: 'Пробные', count: 7 },
  { value: 'arch', label: 'Архив' },
]
const tabIcons: TlOption<string>[] = [
  { value: 'all', label: 'Касса', icon: 'mdi-cash-register' },
  { value: 'debt', label: 'Склад', icon: 'mdi-warehouse' },
  { value: 'trial', label: 'Сотрудники', icon: 'mdi-account-group-outline', note: 'новое' },
]
const tabVariants = ['pill', 'soft', 'underline', 'boxed'] as const
const tabSizes = ['sm', 'md', 'lg'] as const
const tab = ref('all')
const tabI = ref('all')

const chipItems: TlOption<string>[] = [
  { value: 'cash', label: 'Наличные' },
  { value: 'card', label: 'Карта', count: 12 },
  { value: 'iban', label: 'Счёт' },
  { value: 'off', label: 'Недоступно', disabled: true },
]
const chip = ref<string | string[] | null>('card')
const chipsMulti = ref<string | string[] | null>(['cash', 'card'])

const segItems: TlOption<string>[] = [
  { value: 'in', label: 'Приход', icon: 'mdi-arrow-down' },
  { value: 'out', label: 'Расход', icon: 'mdi-arrow-up' },
  { value: 'tr', label: 'Перевод', icon: 'mdi-swap-horizontal' },
]
const segDesc: TlOption<string>[] = [
  { value: 'm', label: 'Месяц', description: '2 400 ₴' },
  { value: 'q', label: 'Квартал', description: '6 900 ₴ · −4%' },
  { value: 'y', label: 'Год', description: '25 900 ₴ · −10%' },
]
const seg = ref('in')
const segD = ref('q')

const cards: TlOption<string>[] = [
  { value: 'one', label: 'Разовое', description: 'одно занятие', icon: 'mdi-calendar-blank-outline' },
  { value: 'sub', label: 'Абонемент', description: '8 занятий в месяц', icon: 'mdi-calendar-month-outline', count: 8 },
  { value: 'year', label: 'Год', description: 'оплата сразу за год', icon: 'mdi-calendar-star' },
]
const card = ref<string | string[] | null>('sub')
const cardM = ref<string | string[] | null>(['one'])
</script>

<template>
  <div>
    <KitH code="TlTabs">Вкладки</KitH>
    <KitDemo title="Вид × размер" prop="variant · size">
      <KitMatrix :rows="tabVariants" :cols="tabSizes" row-title="variant">
        <template #default="{ row, col }"><TlTabs v-model="tab" :items="tabItems.slice(0, 3)" :variant="row" :size="col" /></template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Цвет, иконки, пометка, на всю ширину" prop="color · icon · note · block" bg="white">
      <div class="tl-stack" style="gap: 14px">
        <TlTabs v-model="tabI" :items="tabIcons" color="dark" />
        <TlTabs v-model="tabI" :items="tabIcons" variant="soft" color="blue" />
        <TlTabs v-model="tab" :items="tabItems" variant="underline" block />
        <TlTabs v-model="tab" :items="tabItems" variant="boxed" block color="green" />
      </div>
    </KitDemo>

    <KitH code="TlChips">Фишки-фильтры</KitH>
    <KitDemo title="Заливка × форма" prop="variant · shape">
      <KitMatrix :rows="['soft', 'outline', 'solid'] as const" :cols="['pill', 'rounded', 'square'] as const" row-title="variant">
        <template #default="{ row, col }"><TlChips v-model="chip" :items="chipItems.slice(0, 3)" :variant="row" :shape="col" /></template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Размер, множественный выбор, галочка, цвет, прокрутка" prop="size · multiple · check · color · scroll" bg="white">
      <div class="tl-stack" style="gap: 12px">
        <TlChips v-model="chip" :items="chipItems" size="sm" />
        <TlChips v-model="chip" :items="chipItems" />
        <TlChips v-model="chip" :items="chipItems" size="lg" />
        <TlChips v-model="chipsMulti" :items="chipItems" multiple check color="green" />
        <TlChips v-model="chipsMulti" :items="[...chipItems, ...chipItems.map((c) => ({ ...c, value: c.value + '2' }))]" multiple scroll color="dark" variant="solid" style="max-width: 420px" />
      </div>
    </KitDemo>

    <KitH code="TlSegmented">Сегменты</KitH>
    <KitDemo title="Вид × заливка" prop="variant · fill">
      <KitMatrix :rows="['separate', 'joined', 'track'] as const" :cols="['solid', 'soft'] as const" row-title="variant">
        <template #default="{ row, col }">
          <div style="width: 380px"><TlSegmented v-model="seg" :items="segItems" :variant="row" :fill="col" size="md" /></div>
        </template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Размер × форма" prop="size · shape">
      <KitMatrix :rows="TL_SHAPES" :cols="TL_SIZES" row-title="shape">
        <template #default="{ row, col }">
          <TlSegmented v-model="seg" :items="segItems.slice(0, 2)" :size="col" :shape="row" :block="false" variant="joined" />
        </template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="С описанием, цвет" prop="description · color" bg="white">
      <div class="tl-grid tl-grid-2">
        <TlSegmented v-model="segD" :items="segDesc" />
        <TlSegmented v-model="segD" :items="segDesc" color="dark" variant="track" />
      </div>
    </KitDemo>

    <KitH code="TlChoiceCards">Карточки выбора</KitH>
    <KitDemo title="Индикатор и заливка" prop="indicator · fill · layout" bg="white">
      <div class="tl-stack" style="gap: 16px">
        <TlChoiceCards v-model="card" :items="cards" />
        <TlChoiceCards v-model="card" :items="cards" indicator="radio" fill="outline" />
        <TlChoiceCards v-model="cardM" :items="cards" multiple indicator="check" color="green" layout="row" />
      </div>
    </KitDemo>
    <KitDemo title="Размер и колонки" prop="size · columns" bg="white">
      <div class="tl-stack" style="gap: 16px">
        <TlChoiceCards v-model="card" :items="cards" size="sm" :columns="3" />
        <TlChoiceCards v-model="card" :items="cards" size="lg" :columns="1" layout="row" indicator="radio" color="blue" />
      </div>
    </KitDemo>
  </div>
</template>
