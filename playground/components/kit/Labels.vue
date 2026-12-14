<script setup lang="ts">
import { TL_COLORS } from '@totaling/ui/runtime'

const badgePaints = ['solid', 'soft', 'outline'] as const
const badgeSizes = ['xs', 'sm', 'md', 'lg'] as const
const badgeShapes = ['pill', 'rounded', 'square'] as const
const statusColors = ['red', 'amber', 'blue', 'green', 'brand', 'dark', 'muted', 'off'] as const
const statusVariants = ['dot', 'ring', 'pulse'] as const
const dotSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const avSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const avShapes = ['circle', 'rounded', 'square'] as const
const amtSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const amtWeights = ['regular', 'medium', 'semibold', 'bold'] as const
const people = ['Ольга Петренко', 'Ирина Коваль', 'Андрей Мельник', 'Мария Бойко', 'Тарас Шевчук', 'Анна Литвин', 'Олег Сидоренко']
const filters = ref(['Pro School', 'Черновики', 'Ноябрь'])
</script>

<template>
  <div>
    <h3 class="kl-h">Бейдж <code>TlBadge</code></h3>
    <KitDemo title="Цвет × заливка" prop="color · variant">
      <KitMatrix :rows="badgePaints" :cols="TL_COLORS" row-title="variant">
        <template #default="{ row, col }"><TlBadge :color="col" :variant="row">Статус</TlBadge></template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Размер × форма" prop="size · shape">
      <KitMatrix :rows="badgeShapes" :cols="badgeSizes" row-title="shape">
        <template #default="{ row, col }">
          <TlBadge color="green" :size="col" :shape="row" dot>Работает</TlBadge>
        </template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Точка, иконка, крестик, моно, зачёркнутый" prop="dot · icon · closable · mono · strike" bg="white">
      <div class="tl-row">
        <TlBadge color="green">Работает</TlBadge>
        <TlBadge color="blue">В отпуске</TlBadge>
        <TlBadge color="amber">Испытательный</TlBadge>
        <TlBadge color="red">Уволен</TlBadge>
        <TlBadge variant="outline">Pro School</TlBadge>
        <TlDivider vertical />
        <TlBadge color="brand" dot size="sm">Проведён</TlBadge>
        <TlBadge color="amber" dot size="sm">В пути</TlBadge>
        <TlBadge dot size="sm" strike>Аннулирован</TlBadge>
        <TlDivider vertical />
        <TlBadge color="brand" icon="mdi-star-outline">VIP</TlBadge>
        <TlBadge color="green" variant="solid" icon="mdi-check">Оплачено</TlBadge>
        <TlBadge color="red" variant="outline" mono>−2 400 ₴</TlBadge>
      </div>
      <div class="tl-row kl-mt">
        <span class="kl-muted">Фильтры:</span>
        <TlBadge
          v-for="f in filters"
          :key="f"
          color="brand"
          shape="rounded"
          closable
          @close="filters = filters.filter((x) => x !== f)"
        >
          {{ f }}
        </TlBadge>
        <TlButton v-if="filters.length < 3" size="xs" variant="ghost" @click="filters = ['Pro School', 'Черновики', 'Ноябрь']">
          вернуть
        </TlButton>
      </div>
    </KitDemo>

    <h3 class="kl-h">Пометка <code>TlTag</code> · счётчик <code>TlCounter</code></h3>
    <KitDemo title="Пометка: цвет × заливка" prop="color · variant · size · upper · icon">
      <KitMatrix :rows="['soft', 'outline', 'solid'] as const" :cols="TL_COLORS" row-title="variant">
        <template #default="{ row, col }"><TlTag :color="col" :variant="row">сеть</TlTag></template>
      </KitMatrix>
      <div class="tl-row kl-mt">
        <TlTag size="xs">xs</TlTag>
        <TlTag>sm</TlTag>
        <TlTag upper>заглавные</TlTag>
        <TlTag icon="mdi-eye-outline" color="neutral">видно руководству</TlTag>
        <TlTag color="dark" variant="solid" upper size="xs">ЦС</TlTag>
      </div>
    </KitDemo>
    <KitDemo title="Счётчик: цвет × заливка" prop="color · variant · size · icon · hot">
      <KitMatrix :rows="['soft', 'outline', 'solid'] as const" :cols="TL_COLORS" row-title="variant">
        <template #default="{ row, col }"><TlCounter label="Задач" :value="12" :color="col" :variant="row" /></template>
      </KitMatrix>
      <div class="tl-row kl-mt">
        <TlCounter label="sm" :value="3" size="sm" />
        <TlCounter label="md" :value="3" />
        <TlCounter label="lg" :value="3" size="lg" />
        <TlCounter label="Просрочено" :value="4" hot />
        <TlCounter :value="128" color="brand" variant="solid" />
        <TlCounter label="Пришли" :value="5" icon="mdi-account-check-outline" color="green" />
      </div>
    </KitDemo>

    <h3 class="kl-h">Статус <code>TlStatus</code> · точка <code>TlDot</code></h3>
    <KitDemo title="Статус: цвет × вид" prop="color · variant">
      <KitMatrix :rows="statusVariants" :cols="statusColors" row-title="variant">
        <template #default="{ row, col }"><TlStatus :color="col" :variant="row">Статус</TlStatus></template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Статус: размеры, обычный текст" prop="size · plain" bg="white">
      <div class="tl-row">
        <TlStatus color="green" size="sm">Пришла 08:52</TlStatus>
        <TlStatus color="green">Пришла 08:52</TlStatus>
        <TlStatus color="green" size="lg" variant="ring">Смена открыта</TlStatus>
        <TlStatus color="red" plain>Цветная только точка</TlStatus>
        <TlStatus color="blue" variant="pulse" plain>Идёт урок</TlStatus>
      </div>
    </KitDemo>
    <KitDemo title="Точка: цвета, размеры, ореол, мигание, квадрат" prop="color · size · ring · pulse · shape · custom" bg="white">
      <div class="tl-row">
        <span v-for="c in [...TL_COLORS, 'muted' as const]" :key="c" class="kl-dot"><TlDot :color="c" :label="c" />{{ c }}</span>
      </div>
      <div class="tl-row kl-mt">
        <span v-for="s in dotSizes" :key="s" class="kl-dot"><TlDot color="brand" :size="s" :label="s" />{{ s }}</span>
        <span class="kl-dot"><TlDot color="brand" :size="14" label="14px" />число 14</span>
      </div>
      <div class="tl-row kl-mt">
        <span class="kl-dot"><TlDot color="green" ring label="Смена открыта" />ring</span>
        <span class="kl-dot"><TlDot color="red" pulse label="Live" />pulse</span>
        <span class="kl-dot"><TlDot color="amber" shape="square" size="lg" label="Легенда" />square</span>
        <span class="kl-dot"><TlDot custom="#3BA7A0" size="lg" label="Кабинет 3" />custom #3BA7A0</span>
        <span class="kl-dot"><TlDot custom="#E06AA6" size="lg" shape="square" label="Кабинет 5" />custom · square</span>
      </div>
      <p class="kl-muted" style="margin: 10px 0 0">label у точки — только для экранного диктора и всплывающей подсказки; видимый текст пишите рядом.</p>
    </KitDemo>

    <h3 class="kl-h">Сумма <code>TlAmount</code></h3>
    <KitDemo title="Размеры и толщина" prop="size · weight">
      <KitMatrix :rows="amtWeights" :cols="amtSizes" row-title="weight">
        <template #default="{ row, col }"><TlAmount :value="12450" :size="col" :weight="row" /></template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Тон, знак, подложка, скрытие" prop="tone · signed · chip · hideable · currency" bg="white">
      <div class="tl-row">
        <TlAmount :value="3200" tone="auto" signed />
        <TlAmount :value="-1200" tone="auto" />
        <TlAmount :value="0" tone="auto" />
        <TlAmount :value="18450" tone="brand" />
        <TlAmount :value="650" tone="amber" />
        <TlDivider vertical />
        <TlAmount :value="3200" tone="credit" signed chip />
        <TlAmount :value="-1200" tone="debit" chip />
        <TlAmount :value="18450" tone="brand" chip />
        <TlDivider vertical />
        <TlAmount :value="1450" currency="шт." />
        <TlAmount :value="1450" currency="" />
        <TlDivider vertical />
        <TlAmount :value="18450" hideable size="lg" />
        <span class="kl-muted">← нажмите</span>
      </div>
    </KitDemo>

    <h3 class="kl-h">Аватар <code>TlAvatar</code> · <code>TlAvatarGroup</code></h3>
    <KitDemo title="Размер × форма" prop="size · shape">
      <KitMatrix :rows="avShapes" :cols="avSizes" row-title="shape">
        <template #default="{ row, col }"><TlAvatar name="Ольга Петренко" :size="col" :shape="row" /></template>
      </KitMatrix>
    </KitDemo>
    <KitDemo title="Цвета, заливка, статус, фото" prop="color · variant · status · src" bg="white">
      <div class="tl-row">
        <TlAvatar v-for="c in TL_COLORS" :key="c" :name="`${c} Тест`" :color="c" />
        <TlDivider vertical />
        <TlAvatar v-for="c in ['brand', 'green', 'dark'] as const" :key="c + 's'" :name="`${c} Solid`" :color="c" variant="solid" />
        <TlDivider vertical />
        <TlAvatar v-for="p in people.slice(0, 5)" :key="p" :name="p" color="auto" />
        <TlDivider vertical />
        <TlAvatar name="Ольга Петренко" status="green" size="lg" />
        <TlAvatar name="Ирина Коваль" status="red" size="lg" shape="rounded" />
        <TlAvatar name="Андрей Мельник" status="muted" size="lg" />
      </div>
    </KitDemo>
    <KitDemo title="Группа аватаров" prop="max · size · overlap · shape" bg="white">
      <div class="tl-row">
        <TlAvatarGroup :names="people" />
        <TlAvatarGroup :names="people" size="md" :max="3" />
        <TlAvatarGroup :names="people.slice(0, 3)" size="xs" overlap="sm" />
        <TlAvatarGroup :names="people" size="lg" :max="5" shape="rounded" overlap="sm" />
        <TlAvatarGroup :names="people.slice(0, 4)" overlap="none" color="brand" />
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.kl-h {
  margin: 30px 0 0;
  font-size: 16px;
  font-weight: 600;
}
.kl-h:first-child {
  margin-top: 6px;
}
.kl-h code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-family: var(--tl-mono);
  font-size: 13px;
  font-weight: 500;
}
.kl-mt {
  margin-top: 14px;
}
.kl-dot {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--tl-mono);
  font-size: 12px;
  color: var(--tl-ink-2);
}
.kl-muted {
  font-size: 13px;
  color: var(--tl-ink-3);
}
</style>
