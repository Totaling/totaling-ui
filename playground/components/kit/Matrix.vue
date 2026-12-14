<script setup lang="ts" generic="R extends string | number, C extends string | number">
// Матрица вариантов для витрины: строки × колонки, в ячейке — слот с { row, col }.
//   <KitMatrix :rows="TL_PAINTS" :cols="TL_COLORS" v-slot="{ row, col }">
//     <TlButton :variant="row" :color="col">Кнопка</TlButton>
//   </KitMatrix>
defineProps<{
  rows: readonly R[]
  cols: readonly C[]
  rowTitle?: string
  /** Выравнивание содержимого ячеек. */
  align?: 'start' | 'center'
}>()
</script>

<template>
  <div class="kit-mx-wrap">
    <table class="kit-mx" :class="`kit-mx--${align ?? 'start'}`">
      <thead>
        <tr>
          <th class="kit-mx__corner">{{ rowTitle }}</th>
          <th v-for="c in cols" :key="c">{{ c }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r">
          <th scope="row">{{ r }}</th>
          <td v-for="c in cols" :key="c"><slot :row="r" :col="c" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.kit-mx-wrap {
  overflow-x: auto;
  padding: 14px 16px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r);
  background: var(--tl-card);
}
.kit-mx {
  border-collapse: separate;
  border-spacing: 10px 8px;
  margin: -8px -10px;
}
.kit-mx th {
  font-family: var(--tl-mono);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--tl-ink-3);
  text-align: left;
  white-space: nowrap;
}
.kit-mx tbody th {
  padding-right: 6px;
}
.kit-mx td {
  vertical-align: middle;
}
.kit-mx--center td,
.kit-mx--center thead th {
  text-align: center;
}
</style>
