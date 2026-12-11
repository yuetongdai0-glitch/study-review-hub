import { LayoutGrid, Lock } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { allModules } from '@/router/routeRegistry'
import { useLockStore } from '@/store/lockStore'

/**
 * 右下角模块切换器。
 *
 * @returns 浮动按钮 + 科目面板。
 * @remarks 侧栏只放当前模块的章节，全站科目切换放在右下角按钮里。
 * 设置入口已统一收口到 PC 侧栏底栏、移动端顶栏与首页「我的」，这里不再重复放置。
 */
export default function FloatingNav() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const shellRef = useRef<HTMLElement>(null)
  /* 只有设了启动密码才显示「立即锁屏」；否则按钮点了也没意义。 */
  const lockRequired = useLockStore((state) => state.required)
  const lockNow = useLockStore((state) => state.lock)

  /* 点外部 / Esc 关闭。 */
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (shellRef.current && !shellRef.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  /* 路由变化自动收起。 */
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const currentPath = location.pathname.replace(/\/+$/, '') || '/'

  return (
    <nav
      ref={shellRef}
      className="study-hub-shell"
      data-open={open ? 'true' : 'false'}
      aria-label="切换复习资料"
    >
      <div className="study-hub-panel" id="study-hub-panel">
        <div className="study-hub-panel-header">
          <strong>切换复习科目</strong>
          <div className="study-hub-panel-actions">
            {lockRequired ? (
              <button
                type="button"
                className="study-hub-settings study-hub-lock-now"
                onClick={() => {
                  setOpen(false)
                  lockNow()
                }}
                title="立即锁屏"
                aria-label="立即锁屏"
              >
                <Lock size={13} aria-hidden="true" />
              </button>
            ) : null}
            <Link className="study-hub-home" to="/">
              返回总览
            </Link>
          </div>
        </div>
        <ul className="study-hub-links">
          {allModules
            .filter((item) => !item.homeHidden)
            .map((item, index) => {
              const active = currentPath === item.path
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="study-hub-link"
                    aria-current={active ? 'page' : undefined}
                  >
                    <span className="study-hub-link-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="study-hub-link-name">{item.title}</span>
                    <span className="study-hub-link-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              )
            })}
        </ul>
      </div>

      <button
        type="button"
        className="study-hub-trigger"
        aria-label={open ? '关闭复习资料导航' : '打开复习资料导航'}
        aria-controls="study-hub-panel"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <LayoutGrid aria-hidden="true" />
      </button>
    </nav>
  )
}
