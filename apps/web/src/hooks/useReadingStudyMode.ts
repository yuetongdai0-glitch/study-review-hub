import { useCallback, useEffect, useRef, useState } from 'react'

export type ReadingStudyMode = 'study' | 'quiz'

const KEY_PREFIX = 'study-hub:study-mode:v1:'

function readMode(routeKey: string): ReadingStudyMode {
  try {
    const raw = localStorage.getItem(`${KEY_PREFIX}${routeKey}`)
    if (raw === 'quiz' || raw === 'study') return raw
  } catch {
    // 忽略本地存储异常
  }
  return 'study'
}

/**
 * 全站阅读页通用的「学习模式 / 自测模式」Hook。
 *
 * @param routeKey 当前模块路由标识（按模块独立记忆）。
 * @param enabled 是否启用自测遮罩交互。
 */
export function useReadingStudyMode(routeKey: string, enabled: boolean) {
  const [mode, setModeState] = useState<ReadingStudyMode>(() => (enabled ? readMode(routeKey) : 'study'))
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!enabled) return
    setModeState(readMode(routeKey))
  }, [routeKey, enabled])

  const setMode = useCallback(
    (next: ReadingStudyMode) => {
      setModeState(next)
      try {
        localStorage.setItem(`${KEY_PREFIX}${routeKey}`, next)
      } catch {
        // 忽略写入异常
      }
      if (containerRef.current) {
        containerRef.current.querySelectorAll('[data-revealed]').forEach((node) => {
          node.removeAttribute('data-revealed')
        })
      }
    },
    [routeKey],
  )

  useEffect(() => {
    const root = containerRef.current
    if (!enabled || !root || mode !== 'quiz') return

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      const answerBox = target.closest(
        '.example-answer, .ex .a, .ex .ex-a, .ex-answer, .ex-body .ans, .qa-in',
      ) as HTMLElement | null
      if (!answerBox) return
      const isOpen = answerBox.getAttribute('data-revealed') === 'true'
      if (isOpen) answerBox.removeAttribute('data-revealed')
      else answerBox.setAttribute('data-revealed', 'true')
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [enabled, mode])

  return { mode, setMode, containerRef }
}
