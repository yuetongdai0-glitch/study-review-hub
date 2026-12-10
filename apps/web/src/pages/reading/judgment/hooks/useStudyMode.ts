import { useCallback, useEffect, useRef, useState } from 'react'

export type JudgmentStudyMode = 'study' | 'quiz'

const STORAGE_KEY = 'study-hub:judgment:mode:v1'

function readMode(): JudgmentStudyMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'quiz' || raw === 'study') return raw
  } catch {
    // 忽略读取异常
  }
  return 'study'
}

/**
 * 判断推理页面“学习模式 / 自测模式”控制 Hook。
 *
 * @remarks 学习模式直接展开全部解析；自测模式遮罩解析区，点击单题解析即可切换显隐。
 */
export function useStudyMode() {
  const [mode, setModeState] = useState<JudgmentStudyMode>(() => readMode())
  const containerRef = useRef<HTMLDivElement | null>(null)

  const setMode = useCallback((next: JudgmentStudyMode) => {
    setModeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // 忽略写入异常
    }
    // 切换模式时清空单题临时翻开标记
    if (containerRef.current) {
      containerRef.current.querySelectorAll('.ex[data-revealed]').forEach((node) => {
        node.removeAttribute('data-revealed')
      })
    }
  }, [])

  useEffect(() => {
    const root = containerRef.current
    if (!root || mode !== 'quiz') return

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      const answerBox = target.closest('.ex .a')
      if (!answerBox) return
      const card = answerBox.closest('.ex')
      if (!card) return
      const isOpen = card.getAttribute('data-revealed') === 'true'
      if (isOpen) card.removeAttribute('data-revealed')
      else card.setAttribute('data-revealed', 'true')
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [mode])

  return {
    mode,
    setMode,
    containerRef,
  }
}
