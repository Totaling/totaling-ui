// Общие типы набора Tl*. Импортировать явно:
//   import type { TlOption } from '@totaling/ui/types'

// Типы осей вариантов — тоже отсюда, чтобы в приложении был один путь импорта.
export type {
  TlColor,
  TlPaint,
  TlSize,
  TlShape,
  TlSurface,
  TlRadius,
  TlDensity,
  TlElevation,
  TlFieldLook,
} from './tlVariant'

export type TlValue = string | number

/** Вариант выбора: вкладки, чипы, сегменты, радио-карточки, селект. */
export interface TlOption<V extends TlValue = TlValue> {
  value: V
  label: string
  /** Пояснение под подписью (радио-карточки) или в списке подсказок. */
  description?: string
  /** Число справа от подписи (вкладки, чипы): «Черновики 4». */
  count?: number
  /** Мелкая пометка на вкладке: «руководство». */
  note?: string
  /** Иконка mdi перед подписью. */
  icon?: string
  disabled?: boolean
}

/** Колонка TlTable. */
export interface TlColumn {
  key: string
  title: string
  align?: 'left' | 'right' | 'center'
  /** CSS-ширина: '1%' — по содержимому, '160px' и т. п. */
  width?: string
  /** Моноширинный шрифт для чисел и сумм. */
  mono?: boolean
  /** Колонка второго плана: прячется на ширине ≤ 1100px. */
  optional?: boolean
  nowrap?: boolean
}

/** Пункт TlMenu. */
export interface TlMenuItem {
  label?: string
  icon?: string
  /** Подпись справа серым: сочетание клавиш, число. */
  hint?: string
  danger?: boolean
  disabled?: boolean
  /** Разделитель вместо пункта. */
  divider?: boolean
  onClick?: () => void
}

/** Строка TlReceipt. */
export interface TlReceiptRow {
  label: string
  value?: number | string
  /** Вычитаемое: красным, со знаком «−». */
  negative?: boolean
  /** Пунктирный разделитель вместо строки. */
  separator?: boolean
}

/** Запись TlTimeline. */
export interface TlTimelineItem {
  id: string | number
  /** Заголовок: «<b>Ольга</b> закрыла задачу» — разметка допускается через слот. */
  title: string
  time: string
  /** Комментарий в серой плашке. */
  comment?: string
  /** Изменение поля: было → стало. */
  diff?: { from: string; to: string }
  /** Ключевое событие — фиолетовая точка. */
  key?: boolean
  /** Свой цвет точки события (перекрывает key). */
  color?: import('./tlVariant').TlColor
  /** Иконка mdi вместо точки. */
  icon?: string
}

/** Файл в TlFileDrop. */
export interface TlFileItem {
  id: string | number
  name: string
  /** Подпись под именем: «PDF · 1,2 МБ · 07.11.2026». */
  meta?: string
}
