// Типы и помощники системы вариантов набора Tl* (классы — в assets/css/tl-variants.css).

export type TlColor = 'brand' | 'neutral' | 'dark' | 'green' | 'amber' | 'red' | 'blue'
export type TlPaint = 'solid' | 'soft' | 'outline' | 'ghost' | 'link'
export type TlSize = 'xs' | 'sm' | 'md' | 'lg'
export type TlShape = 'default' | 'square' | 'pill' | 'circle'
export type TlSurface = 'card' | 'flat' | 'outline' | 'soft' | 'tinted' | 'solid' | 'plain'
export type TlRadius = 'none' | 'sm' | 'md'
export type TlDensity = 'compact' | 'default' | 'comfortable'
export type TlElevation = 0 | 1 | 2 | 3

/** Списки значений — для витрины и для перебора в коде. */
export const TL_COLORS: TlColor[] = ['brand', 'neutral', 'dark', 'green', 'amber', 'red', 'blue']
export const TL_PAINTS: TlPaint[] = ['solid', 'soft', 'outline', 'ghost', 'link']
export const TL_SIZES: TlSize[] = ['xs', 'sm', 'md', 'lg']
export const TL_SHAPES: Exclude<TlShape, 'circle'>[] = ['square', 'default', 'pill']
export const TL_SURFACES: TlSurface[] = ['card', 'flat', 'outline', 'soft', 'tinted', 'solid', 'plain']
export const TL_RADII: TlRadius[] = ['none', 'sm', 'md']
export const TL_DENSITIES: TlDensity[] = ['compact', 'default', 'comfortable']

/** Классы раскраски контрола: цвет + заливка (+ реакция на наведение). */
export function tlPaint(color: TlColor, paint: TlPaint, interactive = true): string[] {
  return [`tl-c-${color}`, `tl-paint-${paint}`, interactive ? 'tl-hov' : '']
}

/** Классы размера и формы контрола. */
export function tlControl(size: TlSize, shape: TlShape): string[] {
  return [`tl-sz-${size}`, `tl-sh-${shape}`]
}

/** Классы блока: поверхность, цвет, тень, скругление, плотность. */
export function tlBox(o: {
  surface?: TlSurface
  color?: TlColor
  elevation?: TlElevation
  radius?: TlRadius
  density?: TlDensity
}): string[] {
  return [
    `tl-surface-${o.surface ?? 'card'}`,
    `tl-c-${o.color ?? 'brand'}`,
    o.elevation !== undefined ? `tl-elev-${o.elevation}` : '',
    `tl-rad-${o.radius ?? 'md'}`,
    `tl-dens-${o.density ?? 'default'}`,
  ]
}

/** Цвет аватара по имени: один и тот же человек всегда одного цвета. */
export function tlColorByName(name: string | undefined): TlColor {
  const pool: TlColor[] = ['brand', 'blue', 'green', 'amber', 'red', 'neutral']
  if (!name) return 'brand'
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return pool[h % pool.length]!
}

/** Внешний вид поля формы — общий для TlField, TlInput, TlSelect, TlTextarea, TlAutocomplete. */
export interface TlFieldLook {
  size?: TlSize
  variant?: 'outline' | 'filled' | 'underline'
  shape?: Exclude<TlShape, 'circle'>
  labelPosition?: 'top' | 'left'
  labelWidth?: string
}
