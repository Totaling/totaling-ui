<script setup lang="ts">
import type { TlOption } from '@totaling/ui/types'
import { TL_COLORS } from '@totaling/ui/runtime'

const looks = ['outline', 'filled', 'underline'] as const
const fieldSizes = ['sm', 'md', 'lg'] as const
const fieldShapes = ['square', 'default', 'pill'] as const

const name = ref('Ольга Петренко')
const sum = ref<string | number | null>(2400)
const phone = ref<string | number | null>('')
const pwd = ref<string | number | null>('secret123')
const search = ref<string | number | null>('Коваленко')
const note = ref<string | null>('Оплата за ноябрь, учебник выдан.')
const longNote = ref<string | null>('Растёт по мере ввода текста.\nВторая строка.')

const branches: TlOption<string>[] = [
  { value: 'c', label: 'Центр' },
  { value: 'l', label: 'Левый берег' },
  { value: 'p', label: 'Подол' },
]
const branch = ref<string | null>('c')

const families: TlOption<number>[] = [
  { value: 1, label: 'Коваленко Маша', description: '+380 67 111 22 33' },
  { value: 2, label: 'Шевчук Тарас', description: '+380 50 222 33 44' },
  { value: 3, label: 'Бойко Аня', description: '+380 63 333 44 55' },
  { value: 4, label: 'Литвин Олег', description: '+380 97 444 55 66' },
]
const family = ref<number | null>(null)

const cb = reactive({ a: true, b: false, c: true, d: false })
const sw = reactive({ a: true, b: false, c: true, d: true })
const radio = ref<string | null>('cash')
const payItems: TlOption<string>[] = [
  { value: 'cash', label: 'Наличные', description: 'в кассу филиала' },
  { value: 'card', label: 'Карта', description: 'терминал' },
  { value: 'iban', label: 'На счёт', description: 'по реквизитам', disabled: true },
]
</script>

<template>
  <div>
    <KitH :code="['TlInput', 'TlSelect', 'TlTextarea']">Поля</KitH>
    <KitDemo title="Вид × размер" prop="variant · size" note="по умолчанию outline lg — как в прототипе">
      <KitMatrix :rows="looks" :cols="fieldSizes" row-title="variant">
        <template #default="{ row, col }">
          <div style="width: 200px"><TlInput v-model="name" :label="`${row} · ${col}`" :variant="row" :size="col" /></div>
        </template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Форма углов" prop="shape">
      <KitMatrix :rows="['input', 'select'] as const" :cols="fieldShapes" row-title="поле">
        <template #default="{ row, col }">
          <div style="width: 200px">
            <TlInput v-if="row === 'input'" v-model="search" :shape="col" prefix-icon="mdi-magnify" size="md" clearable />
            <TlSelect v-else v-model="branch" :items="branches" :shape="col" size="md" />
          </div>
        </template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Подпись сверху и слева" prop="labelPosition · labelWidth" bg="white">
      <div class="tl-grid tl-grid-2">
        <div class="tl-stack" style="gap: 12px">
          <TlInput v-model="name" label="ФИО" required />
          <TlSelect v-model="branch" label="Филиал" :items="branches" />
          <TlInput v-model="phone" label="Телефон" type="tel" optional placeholder="+380" />
        </div>
        <div class="tl-stack" style="gap: 12px">
          <TlInput v-model="name" label="ФИО" label-position="left" label-width="120px" required />
          <TlSelect v-model="branch" label="Филиал" :items="branches" label-position="left" label-width="120px" />
          <TlInput v-model="phone" label="Телефон" type="tel" label-position="left" label-width="120px" placeholder="+380" />
        </div>
      </div>
    </KitDemo>
    <KitDemo title="Приставки, иконки, очистка, пароль, счётчик" prop="prefix · suffix · prefixIcon · suffixIcon · clearable · type=password · counter" bg="white">
      <div class="tl-grid tl-grid-3">
        <TlInput v-model="sum" label="Сумма" type="number" suffix="₴" mono align="right" />
        <TlInput v-model="phone" label="Телефон" prefix="+380" type="tel" mono />
        <TlInput v-model="search" label="Поиск" prefix-icon="mdi-magnify" clearable />
        <TlInput v-model="pwd" label="Пароль" type="password" />
        <TlInput v-model="name" label="С иконкой справа" suffix-icon="mdi-account-outline" />
        <TlInput v-model="name" label="Счётчик символов" counter maxlength="40" />
        <TlInput label="Дата" type="date" model-value="2026-11-11" />
        <TlInput label="Время" type="time" model-value="08:52" />
        <TlInput label="Месяц" type="month" model-value="2026-11" />
      </div>
    </KitDemo>
    <KitDemo title="Состояния" prop="hint · error · success · disabled · readonly" bg="white">
      <div class="tl-grid tl-grid-3">
        <TlInput v-model="sum" label="С подсказкой" hint="Без копеек, в гривнах" suffix="₴" />
        <TlInput v-model="phone" label="Ошибка" error="Укажите телефон родителя" />
        <TlInput v-model="name" label="Успех" success="Семья найдена" />
        <TlInput v-model="name" label="Недоступно" disabled />
        <TlInput v-model="name" label="Только чтение" readonly />
        <TlSelect v-model="branch" label="Select с ошибкой" :items="branches" error="Выберите филиал" placeholder="—" />
      </div>
    </KitDemo>
    <KitDemo title="Многострочное поле" prop="TlTextarea · autoGrow · resize · counter · rows" bg="white">
      <div class="tl-grid tl-grid-3">
        <TlTextarea v-model="note" label="Комментарий" :rows="3" counter maxlength="200" />
        <TlTextarea v-model="longNote" label="autoGrow" auto-grow :rows="2" variant="filled" />
        <TlTextarea v-model="note" label="Без изменения размера" :resize="false" variant="underline" hint="resize: false" />
      </div>
    </KitDemo>
    <KitDemo title="Поиск с подсказками" prop="TlAutocomplete · clearable · size · variant" bg="white">
      <div class="tl-grid tl-grid-3">
        <TlAutocomplete v-model="family" :items="families" label="Семья" placeholder="Начните вводить фамилию" clearable />
        <TlAutocomplete v-model="family" :items="families" label="filled · md" variant="filled" size="md" placeholder="Фамилия" />
        <TlAutocomplete v-model="family" :items="families" label="pill" shape="pill" placeholder="Поиск" hint="подсказки по первым буквам" />
      </div>
    </KitDemo>

    <KitH :code="['TlCheckbox', 'TlSwitch', 'TlRadioGroup']">Флажки, переключатели, выбор одного</KitH>
    <KitDemo title="Флажок" prop="size · color · description · indeterminate · boxed · disabled" bg="white">
      <div class="tl-grid tl-grid-3">
        <div class="tl-stack" style="gap: 10px">
          <TlCheckbox v-model="cb.a" label="sm" size="sm" />
          <TlCheckbox v-model="cb.a" label="md" />
          <TlCheckbox v-model="cb.a" label="lg" size="lg" />
          <TlCheckbox v-model="cb.b" label="Частично" indeterminate />
          <TlCheckbox v-model="cb.c" label="Недоступно" disabled />
        </div>
        <div class="tl-stack" style="gap: 10px">
          <TlCheckbox v-for="c in TL_COLORS.slice(0, 5)" :key="c" :model-value="true" :label="c" :color="c" />
        </div>
        <div class="tl-stack" style="gap: 10px">
          <TlCheckbox v-model="cb.c" label="Выдать учебник" description="спишется со склада филиала" boxed />
          <TlCheckbox v-model="cb.d" label="Отправить чек родителю" description="SMS на +380 67 …" boxed color="green" />
        </div>
      </div>
    </KitDemo>
    <KitDemo title="Переключатель" prop="size · color · labelPosition · description · loading · disabled" bg="white">
      <div class="tl-grid tl-grid-3">
        <div class="tl-stack" style="gap: 12px">
          <TlSwitch v-model="sw.a" label="sm" size="sm" />
          <TlSwitch v-model="sw.a" label="md" />
          <TlSwitch v-model="sw.a" label="lg" size="lg" />
          <TlSwitch v-model="sw.b" label="Сохраняется…" loading />
          <TlSwitch v-model="sw.c" label="Недоступно" disabled />
        </div>
        <div class="tl-stack" style="gap: 12px">
          <TlSwitch v-for="c in TL_COLORS.slice(0, 5)" :key="c" :model-value="true" :label="c" :color="c" />
        </div>
        <div class="tl-stack" style="gap: 14px">
          <TlSwitch v-model="sw.d" label="Напоминания о долге" description="за 3 дня до конца отсрочки" />
          <TlSwitch v-model="sw.c" label="Подпись слева" label-position="left" description="labelPosition: left" />
        </div>
      </div>
    </KitDemo>
    <KitDemo title="Выбор одного" prop="direction · size · color · disabled item" bg="white">
      <div class="tl-grid tl-grid-3">
        <TlRadioGroup v-model="radio" :items="payItems" />
        <TlRadioGroup v-model="radio" :items="payItems" direction="row" size="sm" color="green" />
        <TlRadioGroup v-model="radio" :items="payItems.slice(0, 2)" size="lg" color="dark" />
      </div>
    </KitDemo>
  </div>
</template>
