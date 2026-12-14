<script setup lang="ts">
// Заглушка-скелетон, пока грузятся данные.
//   variant text (несколько строк) | block (прямоугольник) | circle (аватар) | row (аватар + 2 строки)
//           | table (строки таблицы)
//   lines — строк для text / table; width, height — размеры block; size — диаметр circle
//   animated — переливается (по умолч. да)
interface Props {
  variant?: 'text' | 'block' | 'circle' | 'row' | 'table'
  lines?: number
  width?: string
  height?: string
  size?: number
  animated?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'text',
  lines: 3,
  width: '100%',
  height: '80px',
  size: 38,
  animated: true,
})
</script>

<template>
  <div class="tl-skel" :class="{ 'tl-skel--anim': animated }" aria-hidden="true">
    <template v-if="variant === 'text'">
      <span v-for="i in lines" :key="i" class="tl-skel__b tl-skel__line" :style="{ width: i === lines && lines > 1 ? '60%' : '100%' }" />
    </template>
    <span v-else-if="variant === 'block'" class="tl-skel__b" :style="{ width, height, borderRadius: '12px' }" />
    <span v-else-if="variant === 'circle'" class="tl-skel__b" :style="{ width: `${size}px`, height: `${size}px`, borderRadius: '50%' }" />
    <div v-else-if="variant === 'row'" class="tl-skel__row">
      <span class="tl-skel__b" :style="{ width: `${size}px`, height: `${size}px`, borderRadius: '50%', flex: 'none' }" />
      <div class="tl-skel__col">
        <span class="tl-skel__b tl-skel__line" style="width: 45%" />
        <span class="tl-skel__b tl-skel__line tl-skel__line--sm" style="width: 70%" />
      </div>
    </div>
    <div v-else class="tl-skel__table">
      <div v-for="i in lines" :key="i" class="tl-skel__tr">
        <span class="tl-skel__b tl-skel__line" style="width: 38%" />
        <span class="tl-skel__b tl-skel__line" style="width: 18%" />
        <span class="tl-skel__b tl-skel__line" style="width: 14%" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tl-skel {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.tl-skel__b {
  display: block;
  background: var(--tl-line-2);
  border-radius: var(--tl-r-xs);
}
.tl-skel--anim .tl-skel__b {
  background: linear-gradient(90deg, var(--tl-line-2) 0%, var(--tl-active) 50%, var(--tl-line-2) 100%);
  background-size: 200% 100%;
  animation: tl-skel 1.3s linear infinite;
}
@keyframes tl-skel {
  to {
    background-position: -200% 0;
  }
}
.tl-skel__line {
  height: 12px;
}
.tl-skel__line--sm {
  height: 10px;
}
.tl-skel__row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.tl-skel__col {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
}
.tl-skel__table {
  display: flex;
  flex-direction: column;
}
.tl-skel__tr {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding: 14px 0;
  border-bottom: 1px solid var(--tl-line-2);
}
.tl-skel__tr:last-child {
  border-bottom: none;
}
@media (prefers-reduced-motion: reduce) {
  .tl-skel--anim .tl-skel__b {
    animation: none;
  }
}
</style>
