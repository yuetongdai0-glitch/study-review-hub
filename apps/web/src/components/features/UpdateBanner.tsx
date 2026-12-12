import { useState } from 'react'
import { useUpdate } from '@/hooks/useUpdate'

/**
 * 网页端新版本轻提示条。
 *
 * 仅在检测到新构建（pendingBuild）且用户未手动忽略当前构建时浮现，
 * 位置避开移动端底部导航栏，点击「立即更新」保留当前阅读路由并加载最新内容。
 */
export default function UpdateBanner() {
  const { pendingBuild, busy, reloadPage } = useUpdate()
  const [dismissedBuild, setDismissedBuild] = useState('')

  if (!pendingBuild || dismissedBuild === pendingBuild) return null

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: 'calc(72px + env(safe-area-inset-bottom, 0px))',
        transform: 'translateX(-50%)',
        zIndex: 2100,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        maxWidth: 'calc(100vw - 24px)',
        padding: '9px 14px',
        borderRadius: 999,
        background: 'rgb(var(--c-surface, 255 255 255))',
        color: 'rgb(var(--c-ink, 31 41 55))',
        border: '1px solid rgb(var(--c-brand, 15 118 110) / 0.35)',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.16)',
        fontSize: 13,
        lineHeight: 1.35,
      }}
    >
      <span style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>发现新版本内容</span>
      <button
        type="button"
        disabled={busy}
        onClick={() => void reloadPage()}
        style={{
          border: 0,
          borderRadius: 999,
          padding: '4px 12px',
          background: 'rgb(var(--c-brand, 15 118 110))',
          color: '#ffffff',
          fontSize: 12.5,
          fontWeight: 700,
          cursor: busy ? 'wait' : 'pointer',
          whiteSpace: 'nowrap',
        }}
      >
        {busy ? '更新中…' : '立即更新'}
      </button>
      <button
        type="button"
        aria-label="稍后更新"
        onClick={() => setDismissedBuild(pendingBuild)}
        style={{
          border: 0,
          background: 'transparent',
          color: 'rgb(var(--c-ink-3, 107 114 128))',
          fontSize: 12.5,
          cursor: 'pointer',
          padding: '2px 4px',
          whiteSpace: 'nowrap',
        }}
      >
        稍后
      </button>
    </div>
  )
}
