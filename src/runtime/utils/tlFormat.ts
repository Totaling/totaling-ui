// Форматтеры для набора Tl*. Вынесены отдельно, чтобы суммы и даты на всех
// экранах выглядели одинаково: «12 450 ₴», «−1 200 ₴», «07.11.2026».

const moneyFmt = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 })

/** Сумма с разделителями тысяч и знаком валюты. Минус — типографский «−». */
export function tlMoney(value: number | null | undefined, currency = '₴'): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  const abs = moneyFmt.format(Math.abs(value)).replace(/ /g, ' ')
  const sign = value < 0 ? '−' : ''
  return currency ? `${sign}${abs} ${currency}` : `${sign}${abs}`
}

/** Число с разделителями тысяч, без валюты. */
export function tlNumber(value: number | null | undefined): string {
  return tlMoney(value, '')
}

/** Дата ДД.ММ.ГГГГ из ISO-строки или Date. */
export function tlDate(value: string | Date | null | undefined): string {
  if (!value) return '—'
  const d = value instanceof Date ? value : new Date(value)
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('ru-RU')
}

/** Инициалы для аватара: «Ольга Петренко» → «ОП». */
export function tlInitials(name: string | null | undefined): string {
  if (!name) return ''
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}
