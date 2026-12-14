<script setup lang="ts">
// Разделитель: линия, линия с подписью («или», «Архив»), вертикальная черта.
//   variant solid | dashed | dotted; strength soft (по умолч.) | strong
//   label — подпись по центру/слева; align center | start
//   vertical — вертикальная черта между элементами строки; spacing — отступы (sm | md | lg | none)
interface Props {
  label?: string
  align?: 'center' | 'start'
  variant?: 'solid' | 'dashed' | 'dotted'
  strength?: 'soft' | 'strong'
  vertical?: boolean
  spacing?: 'none' | 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  align: 'center',
  variant: 'solid',
  strength: 'soft',
  spacing: 'md',
})
</script>

<template>
  <span
    v-if="vertical"
    class="tl-div-v"
    :class="[`tl-div--${variant}`, `tl-div--${strength}`]"
    role="separator"
    aria-orientation="vertical"
  />
  <div
    v-else
    class="tl-div"
    :class="[`tl-div--${variant}`, `tl-div--${strength}`, `tl-div--sp-${spacing}`, `tl-div--${align}`, { 'tl-div--label': label }]"
    role="separator"
  >
    <span v-if="label" class="tl-div__l">{{ label }}</span>
  </div>
</template>

<style scoped>
.tl-div {
  --ln: var(--tl-line-2);
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--tl-font);
}
.tl-div--strong {
  --ln: var(--tl-line);
}
.tl-div::before,
.tl-div::after {
  content: '';
  flex: 1;
  border-top: 1px var(--st, solid) var(--ln);
}
.tl-div--dashed {
  --st: dashed;
}
.tl-div--dotted {
  --st: dotted;
}
.tl-div:not(.tl-div--label)::after {
  display: none;
}
.tl-div--start::before {
  flex: 0 0 0;
  display: none;
}
.tl-div--sp-none {
  margin: 0;
}
.tl-div--sp-sm {
  margin: 8px 0;
}
.tl-div--sp-md {
  margin: 16px 0;
}
.tl-div--sp-lg {
  margin: 28px 0;
}
.tl-div__l {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--tl-ink-3);
  white-space: nowrap;
}
.tl-div-v {
  --ln: var(--tl-line);
  display: inline-block;
  flex: none;
  width: 0;
  height: 18px;
  margin: 0 4px;
  border-left: 1px var(--st, solid) var(--ln);
  vertical-align: middle;
}
.tl-div-v.tl-div--strong {
  --ln: var(--tl-line-strong);
}
</style>
