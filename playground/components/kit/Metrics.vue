<script setup lang="ts">
const kpiSurfaces = ['card', 'flat', 'soft', 'outline', 'tinted', 'solid'] as const
const statSurfaces = ['flat', 'soft', 'outline', 'tinted', 'solid', 'plain'] as const
const kpiColors = ['brand', 'green', 'amber', 'red', 'blue', 'dark'] as const
</script>

<template>
  <div>
    <h3 class="km-h">Плитка показателя <code>TlKpi</code></h3>
    <KitDemo title="Поверхность" prop="surface" bg="app">
      <div class="tl-grid tl-grid-3">
        <TlKpi v-for="s in kpiSurfaces" :key="s" :label="`surface: ${s}`" :value="'18 450'" :surface="s" sub="учебные и учебники" icon="mdi-cash-register" />
      </div>
    </KitDemo>
    <KitDemo title="Цвет (на tinted и solid)" prop="color" bg="app">
      <div class="tl-grid tl-grid-3">
        <TlKpi v-for="c in kpiColors" :key="c" :label="c" :value="23" surface="tinted" :color="c" icon="mdi-chart-line" sub="за неделю" />
      </div>
      <div class="tl-grid tl-grid-3 km-mt">
        <TlKpi v-for="c in kpiColors" :key="c" :label="c" :value="23" surface="solid" :color="c" icon="mdi-chart-line" sub="за неделю" />
      </div>
    </KitDemo>
    <KitDemo title="Размеры" prop="size · align" bg="app">
      <div class="tl-grid tl-grid-3" style="align-items: start">
        <TlKpi label="sm" :value="7" size="sm" sub="компактная" icon="mdi-account-plus-outline" />
        <TlKpi label="md (по умолчанию)" :value="7" sub="как в прототипе" icon="mdi-account-plus-outline" />
        <TlKpi label="lg" :value="7" size="lg" sub="главный показатель" icon="mdi-account-plus-outline" />
      </div>
      <div class="tl-grid tl-grid-3 km-mt">
        <TlKpi label="По центру" value="94 %" align="center" sub="посещаемость" />
        <TlKpi label="По центру, lg" value="94 %" size="lg" align="center" surface="tinted" color="green" />
        <TlKpi label="По центру, sm" value="94 %" size="sm" align="center" surface="soft" />
      </div>
    </KitDemo>
    <KitDemo title="Динамика, прогресс, тревога, загрузка, «+»" prop="trend · progress · hot · warn · loading · addLabel" bg="app">
      <div class="tl-grid tl-grid-4">
        <TlKpi label="Выручка за месяц" value="412 300" :trend="{ value: '+12%', dir: 'up' }" sub="к октябрю" />
        <TlKpi label="Пропуски" :value="38" :trend="{ value: '+5', dir: 'up', good: false }" sub="к прошлой неделе" />
        <TlKpi label="Отток" :value="3" :trend="{ value: '−2', dir: 'down', good: true }" sub="семьи" />
        <TlKpi label="Средний чек" value="2 150" :trend="{ value: '0%', dir: 'flat' }" sub="без изменений" />
        <TlKpi label="План продаж учебников" value="64 / 100" :progress="64" sub="до 30.11" />
        <TlKpi label="Заполненность групп" value="91 %" :progress="91" color="green" />
        <TlKpi label="Должники" :value="23" hot sub="отсрочка истекла у 5 семей" />
        <TlKpi label="Касса не сходится" value="−350" warn sub="сверьте выручку" />
        <TlKpi label="Загружается" loading sub="минутку" />
        <TlKpi label="Записи на пробные" :value="7" add-label="Новая запись" sub="наведите — появится «+»" />
        <TlKpi label="Касса за смену" add-label="Добавить расход">
          <template #value><TlAmount :value="18450" hideable size="xl" /></template>
          <template #sub>учебные <b>15 200</b> · учебники <b>3 250</b></template>
        </TlKpi>
        <TlKpi label="Плоская без тени" :value="12" :elevation="0" radius="sm" sub="elevation 0, radius sm" />
      </div>
    </KitDemo>

    <h3 class="km-h">Плитка цифры <code>TlStat</code></h3>
    <KitDemo title="Поверхность" prop="surface" bg="app">
      <div class="tl-grid tl-grid-3">
        <TlStat v-for="s in statSurfaces" :key="s" :label="s" value="2 340" :surface="s" sub="шт. на ЦС" />
      </div>
    </KitDemo>
    <KitDemo title="Размер, тон числа, подпись, выравнивание" prop="size · tone · labelCase · align · icon" bg="app">
      <div class="tl-grid tl-grid-5">
        <TlStat label="sm" :value="148" size="sm" />
        <TlStat label="md" :value="148" />
        <TlStat label="lg" :value="148" size="lg" />
        <TlStat label="Обычная подпись" :value="148" label-case="normal" />
        <TlStat label="По центру" :value="148" align="center" />
        <TlStat label="brand" value="2 340" tone="brand" icon="mdi-warehouse" />
        <TlStat label="red" :value="9" tone="red" icon="mdi-alert-outline" />
        <TlStat label="green" :value="54" tone="green" icon="mdi-account-check-outline" />
        <TlStat label="amber" :value="3" tone="amber" icon="mdi-truck-outline" />
        <TlStat label="Стаж" value="3 г." surface="soft" />
      </div>
    </KitDemo>
  </div>
</template>

<style scoped>
.km-h {
  margin: 30px 0 0;
  font-size: 16px;
  font-weight: 600;
}
.km-h:first-child {
  margin-top: 6px;
}
.km-h code {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-family: var(--tl-mono);
  font-size: 13px;
  font-weight: 500;
}
.km-mt {
  margin-top: 14px;
}
</style>
