import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * 每个页面路径记住自己的滚动位置。
 *
 * @remarks
 * 用户原话：「不要每次刷新或者锁屏后就回到顶部了 希望保留位置
 * 包括从这返回到总栏也是」「只是说不要滚动动画也不要有一帧的卡顿 要流畅」
 * 「也不要干预正常滚动行为」。
 *
 * 设计原则：
 * ① 滚动停止 200ms 防抖落盘 + `visibilitychange(hidden)` / `pagehide` / `beforeunload` / `freeze`
 *    多通道持久化，确保手机锁屏、切后台、杀进程后重新打开依然能回到原位；
 * ② 同时记录像素位置 `y` 与阅读页章节锚点（`sectionId` + `sectionOffset`），
 *    即使页面内容微调、手机地址栏伸缩或 `<details>` 折叠导致总高变化，也能精准落位且绝不因越界归零；
 * ③ 仅在真实正文挂载后（`[data-route-fallback="true"]` 消失）执行 `window.scrollTo(0, target)` 瞬时落位，
 *    恢复期间禁止把骨架屏的 0 覆盖写入存储；用户一旦触屏或滚轮立即交还控制权。
 */

const KEY_PREFIX = 'study-hub:scroll:'

/** 章节锚点判定线（移动端吸顶栏 52px 下方留少量余量）。 */
const ANCHOR_OFFSET = 72

/** 滚动停稳后的防抖落盘间隔（ms），避免逐帧写 localStorage。 */
const SAVE_DEBOUNCE_MS = 200

/** 懒加载与布局稳定的最长等待窗口（ms）。 */
const RESTORE_TIMEOUT_MS = 3500

/** 落位后再静默观察一小段时间，防止字体/图片加载把位置挤偏。 */
const SETTLE_WINDOW_MS = 350

interface SavedScrollPos {
  /** 绝对滚动像素（兜底与非章节页使用）。 */
  y: number
  /** 视口顶部所处的阅读页章节 id（如 cd15）。 */
  sectionId?: string
  /** 视口顶部相对该章节顶部的像素偏移。 */
  sectionOffset?: number
}

/** 统一路径格式，避免 `/comprehensive-d` 与 `/comprehensive-d/` 存成两个键。 */
function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed || '/'
}

/** 解析已存的位置记录（兼容旧版纯数字字符串）。 */
function parseSavedPos(raw: string | null): SavedScrollPos | null {
  if (raw === null) return null
  const trimmed = raw.trim()
  if (!trimmed) return null
  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as Partial<SavedScrollPos>
      if (typeof parsed.y === 'number' && Number.isFinite(parsed.y) && parsed.y >= 0) {
        return {
          y: Math.round(parsed.y),
          sectionId: typeof parsed.sectionId === 'string' && parsed.sectionId ? parsed.sectionId : undefined,
          sectionOffset:
            typeof parsed.sectionOffset === 'number' && Number.isFinite(parsed.sectionOffset)
              ? Math.max(0, Math.round(parsed.sectionOffset))
              : undefined,
        }
      }
    } catch {
      return null
    }
    return null
  }
  const value = Number(trimmed)
  return Number.isFinite(value) && value >= 0 ? { y: Math.round(value) } : null
}

/** 读某路径上次的滚动位置；没有记录时返回 null。 */
function readPos(pathname: string): SavedScrollPos | null {
  const key = KEY_PREFIX + normalizePath(pathname)
  try {
    return parseSavedPos(window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key))
  } catch {
    return null
  }
}

/** 写某路径的滚动位置。 */
function writePos(pathname: string, pos: SavedScrollPos): void {
  const key = KEY_PREFIX + normalizePath(pathname)
  const payload = JSON.stringify({
    y: Math.max(0, Math.round(pos.y)),
    ...(pos.sectionId ? { sectionId: pos.sectionId } : {}),
    ...(pos.sectionId && typeof pos.sectionOffset === 'number'
      ? { sectionOffset: Math.max(0, Math.round(pos.sectionOffset)) }
      : {}),
  })
  try {
    window.localStorage.setItem(key, payload)
    window.sessionStorage.setItem(key, payload)
  } catch {
    // 隐私模式或空间满时静默忽略，不打断正常阅读。
  }
}

/** 当前是否处于懒加载骨架屏阶段。 */
function isRouteFallbackVisible(): boolean {
  return Boolean(document.querySelector('[data-route-fallback="true"]'))
}

/**
 * 判断页面是否正被浮层/锁屏/抽屉锁住滚动（此状态下浏览器可能把 scrollY 临时归 0）。
 */
function isOverlayScrollLocked(): boolean {
  if (document.querySelector('.hub-lock')) return true
  if (document.querySelector('.app-shell[data-menu="open"]')) return true
  if (document.body.style.overflow === 'hidden' || document.documentElement.style.overflow === 'hidden') return true
  if (document.body.style.position === 'fixed') return true
  return false
}

/**
 * 瞬时滚动到指定纵向位置。
 *
 * @remarks `styles.css` 已将 `html { scroll-behavior: auto; }` 固定，
 * 直接调用 `window.scrollTo(0, y)` 在新旧版 iOS Safari / 微信 WebView 下均瞬时生效且无兼容风险。
 */
function jumpToY(y: number): void {
  window.scrollTo(0, Math.max(0, Math.round(y)))
}

/** 采集当前页面的滚动位置与章节锚点。 */
function captureCurrentPos(): SavedScrollPos {
  const y = Math.max(0, Math.round(window.scrollY))
  if (y === 0) return { y: 0 }

  const sections = document.querySelectorAll<HTMLElement>('section.section[id]')
  let active: HTMLElement | null = null
  for (const sec of sections) {
    if (sec.offsetHeight <= 0) continue
    if (sec.getBoundingClientRect().top <= ANCHOR_OFFSET) {
      active = sec
    } else {
      break
    }
  }

  if (active) {
    const secTop = active.getBoundingClientRect().top + y
    return {
      y,
      sectionId: active.id,
      sectionOffset: Math.max(0, Math.round(y - secTop)),
    }
  }

  return { y }
}

/** 根据已保存的位置与当前 DOM 状态，计算应滚动到的合法目标像素。 */
function resolveTarget(saved: SavedScrollPos): { target: number; ready: boolean } {
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  if (saved.sectionId) {
    const sec = document.getElementById(saved.sectionId)
    if (sec && sec.offsetHeight > 0) {
      const secTop = sec.getBoundingClientRect().top + window.scrollY
      const offset = typeof saved.sectionOffset === 'number' ? saved.sectionOffset : 0
      const clampedOffset = Math.min(offset, Math.max(0, sec.offsetHeight - 24))
      const rawTarget = Math.round(secTop + clampedOffset)
      return {
        target: Math.max(0, Math.min(rawTarget, maxScroll)),
        ready: true,
      }
    }
    return {
      target: Math.max(0, Math.min(saved.y, maxScroll)),
      ready: false,
    }
  }

  return {
    target: Math.max(0, Math.min(saved.y, maxScroll)),
    ready: true,
  }
}

/**
 * 路由切换与刷新时保留滚动位置。
 *
 * @returns 不渲染任何内容。
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  /** 上一次规范化后的路径。 */
  const lastPathRef = useRef<string | null>(null)
  /** 当前页最近一次已知有效位置（离开路由时直接用它落盘，避免读到新路由的 DOM）。 */
  const lastPosRef = useRef<SavedScrollPos>({ y: 0 })
  /** 是否正处于「进页恢复位置」的保护窗口内，期间禁止把中间值 0 写回存储。 */
  const restoringRef = useRef(false)
  /** 防抖写入定时器句柄。 */
  const saveTimerRef = useRef<number | null>(null)

  /* 统一由我们按路径接管滚动恢复，避免浏览器原生恢复在懒加载骨架屏时把位置拉回 0。 */
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  /*
   * 监听滚动：仅更新内存引用 + 200ms 防抖落盘。
   * 滚动过程零同步存储写入，既保证手机锁屏/杀进程不丢进度，也不影响原生顺滑度。
   */
  useEffect(() => {
    const clearSaveTimer = () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current)
        saveTimerRef.current = null
      }
    }

    const onScroll = () => {
      if (restoringRef.current || isRouteFallbackVisible()) return
      const path = lastPathRef.current
      if (!path) return

      const y = Math.max(0, Math.round(window.scrollY))
      // 浮层/锁屏/抽屉锁滚动时，忽略浏览器制造的假 0；若 y > 0（如点抽屉目录跳章节）则正常记录。
      if (y === 0 && isOverlayScrollLocked()) return

      const pos = captureCurrentPos()
      lastPosRef.current = pos
      clearSaveTimer()
      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null
        if (restoringRef.current || isRouteFallbackVisible()) return
        if (lastPathRef.current === path) writePos(path, lastPosRef.current)
      }, SAVE_DEBOUNCE_MS)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearSaveTimer()
    }
  }, [])

  /* 路由变化或首次进入时：保存上一页位置，并在正文挂载后瞬间恢复本页位置。 */
  useEffect(() => {
    const path = normalizePath(pathname)
    const prev = lastPathRef.current

    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current)
      saveTimerRef.current = null
    }

    /*
     * 离开上一页时直接写 `lastPosRef.current`：
     * 此时 React 已把新路由渲染进 DOM，若再读 window.scrollY / DOM 锚点会串到新页面。
     */
    if (prev !== null && prev !== path && !restoringRef.current) {
      writePos(prev, lastPosRef.current)
    }

    lastPathRef.current = path

    // 带页内锚点时交由锚点逻辑定位。
    if (hash) {
      restoringRef.current = false
      return
    }

    const saved = readPos(path)
    if (!saved || saved.y <= 0) {
      restoringRef.current = false
      lastPosRef.current = { y: 0 }
      if (window.scrollY > 1) jumpToY(0)
      return
    }

    // 进入恢复保护期，并保留旧记录防止中途切走被写成 0。
    restoringRef.current = true
    lastPosRef.current = saved

    let cancelled = false
    let rafId = 0
    let settleTimer: number | null = null
    let timeoutTimer: number | null = null
    let mo: MutationObserver | null = null
    let ro: ResizeObserver | null = null

    const cleanup = () => {
      if (cancelled) return
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      if (settleTimer !== null) window.clearTimeout(settleTimer)
      if (timeoutTimer !== null) window.clearTimeout(timeoutTimer)
      mo?.disconnect()
      ro?.disconnect()
      window.removeEventListener('touchstart', onUserInteract)
      window.removeEventListener('wheel', onUserInteract)
      window.removeEventListener('keydown', onUserKey)
    }

    const finishRestore = (captureAfter = false) => {
      cleanup()
      restoringRef.current = false
      if (captureAfter && !isRouteFallbackVisible()) {
        const y = Math.max(0, Math.round(window.scrollY))
        if (!(y === 0 && isOverlayScrollLocked())) {
          lastPosRef.current = captureCurrentPos()
        }
      }
    }

    // 用户一旦主动滑屏/滚轮/按键，立刻停止恢复并交还控制权。
    const onUserInteract = () => finishRestore(true)
    const onUserKey = (event: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
        finishRestore(true)
      }
    }

    window.addEventListener('touchstart', onUserInteract, { passive: true })
    window.addEventListener('wheel', onUserInteract, { passive: true })
    window.addEventListener('keydown', onUserKey, { passive: true })

    const tryApply = () => {
      if (cancelled) return
      if (isRouteFallbackVisible()) return

      const { target, ready } = resolveTarget(saved)
      if (!ready) return

      if (Math.abs(window.scrollY - target) > 1) {
        jumpToY(target)
      }

      // 落位后静默观察短暂窗口，确认无二次布局偏移即收手。
      if (settleTimer !== null) window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        if (cancelled) return
        if (!isRouteFallbackVisible()) {
          const finalCheck = resolveTarget(saved)
          if (finalCheck.ready && Math.abs(window.scrollY - finalCheck.target) > 2) {
            jumpToY(finalCheck.target)
          }
        }
        finishRestore(true)
      }, SETTLE_WINDOW_MS)
    }

    const scheduleApply = () => {
      if (cancelled) return
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        rafId = 0
        tryApply()
      })
    }

    // 监听正文挂载（Suspense 替换骨架屏）与文档高度变化。
    const rootNode = document.getElementById('root') ?? document.body
    if (typeof MutationObserver !== 'undefined') {
      mo = new MutationObserver(scheduleApply)
      mo.observe(rootNode, { childList: true, subtree: true })
    }
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleApply)
      ro.observe(document.documentElement)
    }

    // 立刻尝试一次（非懒加载或已缓存 chunk 可在首帧完成，零闪烁）。
    tryApply()
    scheduleApply()

    // 超时兜底：无论如何都在窗口结束后释放保护期。
    timeoutTimer = window.setTimeout(() => {
      if (!cancelled && !isRouteFallbackVisible()) {
        const finalCheck = resolveTarget(saved)
        if (Math.abs(window.scrollY - finalCheck.target) > 2) {
          jumpToY(finalCheck.target)
        }
      }
      finishRestore(true)
    }, RESTORE_TIMEOUT_MS)

    return () => {
      cleanup()
    }
  }, [pathname, hash])

  /*
   * 切后台 / 锁屏 / 刷新 / 关闭前立刻落盘。
   * 手机端（iOS Safari / PWA / 微信）`visibilitychange -> hidden` 比 `beforeunload` 可靠得多。
   */
  useEffect(() => {
    const flush = () => {
      const path = lastPathRef.current
      if (!path || restoringRef.current || isRouteFallbackVisible()) return
      const y = Math.max(0, Math.round(window.scrollY))
      if (y === 0 && isOverlayScrollLocked()) return
      const pos = captureCurrentPos()
      lastPosRef.current = pos
      writePos(path, pos)
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') flush()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('pagehide', flush)
    window.addEventListener('beforeunload', flush)
    document.addEventListener('freeze', flush)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pagehide', flush)
      window.removeEventListener('beforeunload', flush)
      document.removeEventListener('freeze', flush)
    }
  }, [])

  return null
}
