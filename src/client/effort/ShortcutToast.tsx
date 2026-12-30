/**
 * 快捷键操作成功的轻量 Toast：固定悬浮在页面底部，不接收指针事件，
 * 自动消失；通过 role="status" 向辅助技术播报结果。
 */
import type { ReactElement } from 'react'
import css from './effort.module.css'

export function ShortcutToast({ message, nonce }: { message: string; nonce: number }): ReactElement {
  return (
    <div
      key={nonce}
      className={css.shortcutToast}
      data-effort-slider-toast="true"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className={css.shortcutToastIcon} aria-hidden="true">✓</span>
      <span>{message}</span>
    </div>
  )
}
