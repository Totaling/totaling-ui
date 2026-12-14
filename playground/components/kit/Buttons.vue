<script setup lang="ts">
import { TL_COLORS, TL_PAINTS, TL_SHAPES, TL_SIZES } from '@totaling/ui/runtime'

const busy = ref(false)
function fake() {
  busy.value = true
  setTimeout(() => (busy.value = false), 1200)
}
const iconPaints = ['solid', 'soft', 'outline', 'ghost'] as const
const iconShapes = ['square', 'default', 'circle'] as const
</script>

<template>
  <div>
    <KitDemo title="Цвет × заливка" prop="color · variant" note="35 сочетаний; по умолчанию neutral outline. У amber solid — тёмный текст">
      <KitMatrix :rows="TL_PAINTS" :cols="TL_COLORS" row-title="variant">
        <template #default="{ row, col }">
          <TlButton :color="col" :variant="row" size="sm">Кнопка</TlButton>
        </template>
      </KitMatrix>
    </KitDemo>

    <KitDemo title="Размеры" prop="size" note="xs 28 · sm 32 · md 38 · lg 44 px">
      <KitMatrix :rows="['solid', 'outline', 'soft'] as const" :cols="TL_SIZES" row-title="variant">
        <template #default="{ row, col }">
          <TlButton color="brand" :variant="row" :size="col" icon="mdi-plus">Добавить</TlButton>
        </template>
      </KitMatrix>
    </KitDemo>

    <KitDemo title="Форма" prop="shape">
      <KitMatrix :rows="['solid', 'outline'] as const" :cols="TL_SHAPES" row-title="variant">
        <template #default="{ row, col }">
          <TlButton color="brand" :variant="row" :shape="col">Провести</TlButton>
        </template>
      </KitMatrix>
    </KitDemo>

    <KitDemo title="Иконки, ширина, состояния" prop="icon · iconEnd · block · align · strong · loading · disabled" bg="white">
      <div class="tl-row">
        <TlButton color="brand" variant="solid" icon="mdi-plus">Слева</TlButton>
        <TlButton icon-end="mdi-chevron-down">Справа</TlButton>
        <TlButton icon="mdi-printer-outline" icon-end="mdi-chevron-down">Обе</TlButton>
        <TlButton color="brand" variant="solid" strong>Жирная</TlButton>
        <TlButton color="brand" variant="solid" :loading="busy" @click="fake">Нажми — загрузка</TlButton>
        <TlButton color="brand" variant="solid" disabled>Недоступна</TlButton>
        <TlButton disabled>Недоступна</TlButton>
        <TlButton color="brand" variant="link" icon-end="mdi-arrow-right">Все задачи</TlButton>
      </div>
      <div class="tl-stack kb-narrow">
        <TlButton color="brand" variant="solid" block>На всю ширину</TlButton>
        <TlButton block align="between" icon="mdi-file-document-outline" icon-end="mdi-chevron-right">
          Содержимое по краям
        </TlButton>
        <TlButton variant="soft" block align="start" icon="mdi-magnify">Прижато влево</TlButton>
      </div>
    </KitDemo>

    <KitDemo title="Кнопка-иконка: заливка × форма" prop="TlIconButton · variant · shape">
      <KitMatrix :rows="iconPaints" :cols="iconShapes" row-title="variant" align="center">
        <template #default="{ row, col }">
          <span class="tl-row" style="gap: 6px; justify-content: center">
            <TlIconButton icon="mdi-pencil-outline" label="Изменить" :variant="row" :shape="col" />
            <TlIconButton icon="mdi-plus" label="Добавить" color="brand" :variant="row" :shape="col" />
            <TlIconButton icon="mdi-delete-outline" label="Удалить" color="red" :variant="row" :shape="col" />
          </span>
        </template>
      </KitMatrix>
    </KitDemo>

    <KitDemo title="Кнопка-иконка: размеры" prop="TlIconButton · size" note="глиф = 1.2em от (иконка размера + 2px): xs 28 → 20 · md 38 → 24 · lg 44 → 26">
      <KitMatrix :rows="iconPaints" :cols="TL_SIZES" row-title="variant" align="center">
        <template #default="{ row, col }">
          <span class="tl-row" style="gap: 6px; justify-content: center">
            <TlIconButton icon="mdi-chevron-left" label="Назад" :variant="row" :size="col" />
            <TlIconButton icon="mdi-dots-horizontal" label="Ещё" color="brand" :variant="row" :size="col" />
          </span>
        </template>
      </KitMatrix>
    </KitDemo>

    <KitDemo title="Кнопка-иконка: состояния" prop="dot · pressed · loading · disabled" bg="white">
      <div class="tl-row">
        <TlIconButton icon="mdi-bell-outline" label="Есть новое" dot="red" />
        <TlIconButton icon="mdi-pin-outline" label="Закреплено" color="brand" pressed />
        <TlIconButton icon="mdi-refresh" label="Обновляется" loading />
        <TlIconButton icon="mdi-chevron-right" label="Недоступно" disabled />
        <TlIconButton icon="mdi-chevron-left" label="Назад" shape="circle" size="lg" color="dark" variant="solid" />
      </div>
    </KitDemo>

    <KitDemo title="Быстрые действия" prop="TlQuickAction · variant · iconStyle · size · layout" bg="app">
      <div class="tl-row">
        <TlQuickAction variant="solid" icon="mdi-plus" title="Внести платёж" subtitle="оплата обучения, учебников" />
        <TlQuickAction icon="mdi-magnify" title="Поиск по семье" subtitle="по фамилии, телефону, ученику" />
        <TlQuickAction variant="soft" icon="mdi-book-open-variant" title="Выдать учебники" subtitle="12 оплачено" />
      </div>
      <div class="tl-row kb-mt">
        <TlQuickAction variant="solid" color="green" icon="mdi-cash-plus" icon-style="badge" title="Приход" subtitle="в кассу" hint="Ctrl+P" />
        <TlQuickAction icon="mdi-cash-minus" color="red" icon-style="badge" title="Расход" subtitle="из кассы" arrow />
        <TlQuickAction variant="soft" color="amber" icon="mdi-safe" icon-style="badge" title="Инкассация" subtitle="сдать выручку" arrow />
      </div>
      <div class="tl-row kb-mt">
        <TlQuickAction layout="stack" size="lg" icon-style="badge" icon="mdi-account-plus-outline" title="Новый ученик" subtitle="анкета и семья" />
        <TlQuickAction layout="stack" size="lg" icon-style="badge" color="blue" icon="mdi-calendar-plus" title="Пробное" subtitle="запись на урок" />
        <TlQuickAction layout="stack" size="lg" icon-style="badge" color="green" variant="soft" icon="mdi-truck-delivery-outline" title="Приём товара" subtitle="от ЦС" />
        <TlQuickAction layout="stack" size="lg" icon-style="badge" color="dark" variant="solid" icon="mdi-lock-outline" title="Закрыть смену" subtitle="сверка кассы" />
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.kb-narrow {
  max-width: 380px;
  margin-top: 16px;
  gap: 8px;
}
.kb-mt {
  margin-top: 14px;
}
</style>
