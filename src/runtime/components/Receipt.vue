<script setup lang="ts">
// Квитанция расчёта: строки сумм, пунктир, итог крупно, ниже новый баланс.
//   surface    soft (по умолч.) | flat | plain | dashed (пунктирная рамка, «чек»)
//   size       sm | md | lg
//   totalColor green (по умолч.) | brand | red | ink
//   currency   знак валюты
// Слот after — плашка под итогом («Новый баланс семьи: …»).
import { tlMoney } from '../utils/tlFormat'
import type { TlReceiptRow } from '../utils/tlTypes'

interface Props {
  rows: TlReceiptRow[]
  totalLabel?: string
  total?: number
  currency?: string
  surface?: 'soft' | 'flat' | 'plain' | 'dashed'
  size?: 'sm' | 'md' | 'lg'
  totalColor?: 'green' | 'brand' | 'red' | 'ink'
}

withDefaults(defineProps<Props>(), {
  totalLabel: 'Итого',
  currency: '₴',
  surface: 'soft',
  size: 'md',
  totalColor: 'green',
})

function fmt(v: number | string | undefined, currency: string) {
  return typeof v === 'number' ? tlMoney(v, currency) : (v ?? '')
}
</script>

<template>
  <div class="tl-rcpt" :class="[`tl-rcpt--${surface}`, `tl-rcpt--${size}`, `tl-rcpt--t-${totalColor}`]">
    <template v-for="(r, i) in rows" :key="i">
      <div v-if="r.separator" class="tl-rcpt__sep" />
      <div v-else class="tl-rcpt__row">
        <span class="tl-rcpt__lbl">{{ r.label }}</span>
        <span class="tl-rcpt__val" :class="{ 'tl-rcpt__neg': r.negative }">{{ r.negative ? '−' : '' }}{{ fmt(r.value, currency) }}</span>
      </div>
    </template>
    <template v-if="total !== undefined">
      <div class="tl-rcpt__sep" />
      <div class="tl-rcpt__total">
        <span class="tl-rcpt__tl">{{ totalLabel }}</span>
        <span class="tl-rcpt__sum">{{ tlMoney(total, currency) }}</span>
      </div>
    </template>
    <div v-if="$slots.after" class="tl-rcpt__after"><slot name="after" /></div>
  </div>
</template>

<style scoped>
.tl-rcpt {
  padding: 16px 20px;
  border: 1px solid var(--tl-line);
  border-radius: var(--tl-r);
  font-family: var(--tl-mono);
  font-variant-numeric: tabular-nums;
  font-size: 14px;
  color: var(--tl-ink);
}
.tl-rcpt--soft {
  background: var(--tl-head);
}
.tl-rcpt--flat {
  background: var(--tl-card);
}
.tl-rcpt--plain {
  padding: 0;
  border: none;
  background: transparent;
}
.tl-rcpt--dashed {
  background: var(--tl-card);
  border: 1px dashed var(--tl-line-strong);
  border-radius: var(--tl-r-xs);
}
.tl-rcpt--sm {
  padding: 10px 14px;
  font-size: 13px;
}
.tl-rcpt--lg {
  padding: 22px 26px;
  font-size: 15px;
}
.tl-rcpt__row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 5px 0;
}
.tl-rcpt__lbl {
  font-family: var(--tl-font);
  font-size: 0.96em;
  font-weight: 600;
  color: var(--tl-ink-2);
}
.tl-rcpt__val,
.tl-rcpt__sum {
  flex: none;
  white-space: nowrap;
}
.tl-rcpt__neg {
  color: var(--tl-red);
}
.tl-rcpt__sep {
  margin: 8px 0;
  border-top: 1px dashed var(--tl-line);
}
.tl-rcpt__total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding-top: 6px;
}
.tl-rcpt__tl {
  font-family: var(--tl-font);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.tl-rcpt__sum {
  font-size: 22px;
  font-weight: 600;
}
.tl-rcpt--sm .tl-rcpt__sum {
  font-size: 18px;
}
.tl-rcpt--lg .tl-rcpt__sum {
  font-size: 30px;
}
.tl-rcpt--t-green .tl-rcpt__sum {
  color: var(--tl-green);
}
.tl-rcpt--t-brand .tl-rcpt__sum {
  color: var(--tl-brand-ink);
}
.tl-rcpt--t-red .tl-rcpt__sum {
  color: var(--tl-red);
}
.tl-rcpt--t-ink .tl-rcpt__sum {
  color: var(--tl-ink);
}
.tl-rcpt__after {
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: var(--tl-r-sm);
  background: var(--tl-brand-2);
  color: var(--tl-brand-ink);
  font-family: var(--tl-font);
  font-size: 13px;
  font-weight: 600;
}
.tl-rcpt__after :deep(b) {
  font-family: var(--tl-mono);
}
</style>
