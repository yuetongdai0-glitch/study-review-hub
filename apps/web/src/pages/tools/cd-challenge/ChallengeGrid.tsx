import { App, Button, Tooltip } from 'antd'
import { ClipboardCopy, Eraser, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { loadAnswer, saveAnswer } from './storage'

/** 固定每行格数，保证段落与换行位置在不同屏宽下稳定。 */
const COLS_FIXED = 25
/** 占位空格（全角空格），使 textarea 换行与 25 列网格一字一格对齐。 */
const BLANK = '\u3000'
/** 撤销上限。 */
const UNDO_MAX = 30

function toBlanks(value: string): string {
  return value.replace(/ /g, BLANK)
}

export interface ChallengeGridProps {
  /** 当前题目 ID，用于按题读写本地缓存。 */
  questionId: string
  /** 参考字数上限（如 300 / 400 / 600），用于字数提示。 */
  wordLimit?: number
  /** 作答状态变化时通知父组件更新“已作答”标记。 */
  onAnsweredChange?: (questionId: string, hasContent: boolean) => void
  /** 是否允许紧凑边距（双栏分屏时使用）。 */
  compact?: boolean
}

/**
 * 综应 D 闯关专用方格答题纸。
 *
 * 复用 ExamSheet 的中文输入法安全方案：
 * - 单一非受控透明 textarea 承载输入（绝不拆分为逐格 input）；
 * - 组合输入期间不触发 setText，compositionEnd 统一提交；
 * - textarea fontSize === cell 保证候选框紧贴当前格子；
 * - 切题时自动切换本地缓存并重置撤销栈。
 */
export default function ChallengeGrid({ questionId, wordLimit, onAnsweredChange, compact }: ChallengeGridProps) {
  const { message, modal } = App.useApp()

  const wrapRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const caretRef = useRef<HTMLDivElement>(null)
  const undoRef = useRef<Array<{ text: string; start: number }>>([])
  const saveTimerRef = useRef(0)
  const composingRef = useRef(false)
  const activeIdRef = useRef(questionId)
  activeIdRef.current = questionId

  const [text, setText] = useState('')
  const [cell, setCell] = useState(26)
  const [rows, setRows] = useState(18)
  const [focused, setFocused] = useState(false)
  const [caret, setCaret] = useState<{ row: number; col: number } | null>(null)
  const [sel, setSel] = useState<{ start: number; end: number } | null>(null)
  const [savedHint, setSavedHint] = useState(false)

  /* 切题时立即读取该题缓存，清空撤销栈与选区。 */
  useEffect(() => {
    window.clearTimeout(saveTimerRef.current)
    const cached = toBlanks(loadAnswer(questionId))
    undoRef.current = []
    composingRef.current = false
    setText(cached)
    setSel(null)
    setCaret(null)
    setSavedHint(false)
    if (editorRef.current) editorRef.current.value = cached
  }, [questionId])

  /* 非受控补偿：仅在程序性修改 text 时写回 DOM。 */
  useEffect(() => {
    const editor = editorRef.current
    if (editor && editor.value !== text) editor.value = text
  }, [text])

  /* 自适应格宽与行数。 */
  const layout = useCallback(() => {
    const wrap = wrapRef.current
    const paper = paperRef.current
    if (!wrap || !paper) return

    const paperStyle = getComputedStyle(paper)
    const inner =
      paper.clientWidth -
      parseFloat(paperStyle.paddingLeft || '0') -
      parseFloat(paperStyle.paddingRight || '0')
    const avail = Math.max(160, Math.floor(inner))
    const cellSize = Math.floor((avail / COLS_FIXED) * 100) / 100
    setCell(cellSize)

    const wrapStyle = getComputedStyle(wrap)
    const availHeight =
      wrap.clientHeight -
      parseFloat(wrapStyle.paddingTop || '0') -
      parseFloat(wrapStyle.paddingBottom || '0') -
      parseFloat(paperStyle.paddingTop || '0') -
      parseFloat(paperStyle.paddingBottom || '0') -
      parseFloat(paperStyle.borderTopWidth || '0') -
      parseFloat(paperStyle.borderBottomWidth || '0') -
      6
    const byHeight = Math.floor(Math.max(0, availHeight) / Math.max(12, cellSize))
    const byLimit = wordLimit ? Math.ceil(wordLimit / COLS_FIXED) + 4 : 16
    setRows(Math.max(10, byHeight, byLimit, Math.ceil(text.length / COLS_FIXED) + 3))
  }, [text.length, wordLimit])

  useEffect(() => {
    layout()
    const observer = new ResizeObserver(layout)
    if (wrapRef.current) observer.observe(wrapRef.current)
    window.addEventListener('resize', layout)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', layout)
    }
  }, [layout])

  /* 防抖落盘，切题或页面隐藏前立即保存。 */
  const persistNow = useCallback(
    (id: string, value: string) => {
      window.clearTimeout(saveTimerRef.current)
      const ok = saveAnswer(id, value)
      if (!ok) {
        message.error('本地存储空间不足，暂存失败')
        return
      }
      const hasContent = value.replace(/[\s\u3000]/g, '').length > 0
      onAnsweredChange?.(id, hasContent)
      setSavedHint(true)
    },
    [message, onAnsweredChange],
  )

  const scheduleSave = useCallback(
    (value: string) => {
      const targetId = activeIdRef.current
      window.clearTimeout(saveTimerRef.current)
      saveTimerRef.current = window.setTimeout(() => persistNow(targetId, value), 400)
    },
    [persistNow],
  )

  useEffect(() => {
    return () => {
      window.clearTimeout(saveTimerRef.current)
    }
  }, [])

  function updateCaret() {
    const editor = editorRef.current
    if (!editor) return
    const index = editor.selectionStart ?? 0
    const row = Math.floor(index / COLS_FIXED)
    const col = index % COLS_FIXED
    setCaret({ row, col })
    const node = caretRef.current
    if (node) {
      node.style.transform = `translate(${col * cell}px, ${row * cell}px)`
      node.style.width = `${cell}px`
      node.style.height = `${cell}px`
    }
  }

  function placeCaret(index: number) {
    const editor = editorRef.current
    if (!editor) return
    let next = text
    if (index > next.length) {
      next = next + BLANK.repeat(index - next.length)
      setText(next)
      editor.value = next
    }
    editor.focus()
    editor.setSelectionRange(index, index)
    setFocused(true)
    setCaret({ row: Math.floor(index / COLS_FIXED), col: index % COLS_FIXED })
    requestAnimationFrame(() => {
      const target = editorRef.current
      if (!target) return
      if (document.activeElement !== target) target.focus()
      try {
        target.setSelectionRange(index, index)
      } catch {
        // 忽略越界
      }
      updateCaret()
    })
  }

  function collapseSelection() {
    const editor = editorRef.current
    if (!editor) return
    if (editor.selectionStart !== editor.selectionEnd) {
      const pos = editor.selectionEnd ?? 0
      editor.setSelectionRange(pos, pos)
    }
  }

  function pushUndo(value: string) {
    undoRef.current.push({ text: value, start: editorRef.current?.selectionStart ?? 0 })
    if (undoRef.current.length > UNDO_MAX) undoRef.current.shift()
  }

  function undo() {
    const prev = undoRef.current.pop()
    if (!prev) return
    setText(prev.text)
    if (editorRef.current) editorRef.current.value = prev.text
    placeCaret(prev.start)
    scheduleSave(prev.text)
  }

  function moveCaret(key: string) {
    const editor = editorRef.current
    if (!editor) return false
    const pos = editor.selectionStart ?? 0
    const lineStart = Math.floor(pos / COLS_FIXED) * COLS_FIXED
    const limit = Math.min(rows * COLS_FIXED - 1, Math.max(text.length + COLS_FIXED * 2, text.length))
    let next = pos
    if (key === 'ArrowLeft') next = pos - 1
    else if (key === 'ArrowRight') next = pos + 1
    else if (key === 'ArrowUp') {
      if (pos - COLS_FIXED < 0) return true
      next = pos - COLS_FIXED
    } else if (key === 'ArrowDown') {
      if (pos + COLS_FIXED > limit) return true
      next = pos + COLS_FIXED
    } else if (key === 'Home') next = lineStart
    else if (key === 'End') next = Math.min(lineStart + COLS_FIXED - 1, Math.max(text.length, lineStart))
    next = Math.max(0, Math.min(limit, next))
    placeCaret(next)
    collapseSelection()
    return true
  }

  function deleteSmart(dir: -1 | 1) {
    const editor = editorRef.current
    if (!editor) return false
    const pos = editor.selectionStart ?? 0
    if (pos !== (editor.selectionEnd ?? 0)) return false
    let target = pos
    if (dir === -1) {
      if (pos === 0) return false
      target = pos - 1
    } else {
      if (pos >= text.length) return false
      target = pos
    }
    pushUndo(text)
    const next = text.slice(0, target) + text.slice(target + 1)
    setText(next)
    editor.value = next
    const caretIndex = dir === -1 ? target : pos
    setTimeout(() => placeCaret(caretIndex), 0)
    scheduleSave(next)
    return true
  }

  const plainText = useMemo(
    () => text.replace(/\u3000/g, ' ').replace(/[ \t]+$/gm, '').trim(),
    [text],
  )
  const charCount = useMemo(() => text.replace(/[\s\u3000]/g, '').length, [text])
  const isOverLimit = Boolean(wordLimit && charCount > wordLimit)

  async function handleCopy() {
    if (!plainText) {
      message.info('当前还没有作答内容')
      return
    }
    try {
      await navigator.clipboard.writeText(plainText)
      message.success('已复制作答内容')
    } catch {
      message.error('复制失败，请手动选择文本')
    }
  }

  function handleClear() {
    if (!text.length) return
    modal.confirm({
      title: '清空本题作答？',
      content: '仅清空当前这道题的格纸内容，不影响其他题目的缓存。',
      okText: '清空',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        pushUndo(text)
        setText('')
        if (editorRef.current) editorRef.current.value = ''
        persistNow(activeIdRef.current, '')
      },
    })
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-sunken">
      {/* 格纸工具栏 */}
      <div className="flex flex-wrap items-center gap-2 border-b border-line bg-surface px-3 py-1.5 text-[12px]">
        <span className="font-semibold text-ink">方格答题区</span>
        <span
          className={[
            'rounded-full px-2 py-0.5 font-num tabular-nums',
            isOverLimit ? 'bg-red-50 font-semibold text-red-600' : 'bg-sunken text-ink-2',
          ].join(' ')}
        >
          已写 <b>{charCount}</b>
          {wordLimit ? ` / ${wordLimit}` : ''} 字
        </span>
        {savedHint && charCount > 0 ? (
          <span className="hidden text-[11px] text-emerald-600 sm:inline">已自动缓存</span>
        ) : null}
        <div className="ml-auto flex items-center gap-1">
          <Tooltip title="撤销（Cmd/Ctrl+Z）">
            <Button size="small" icon={<RotateCcw size={13} />} onClick={undo} />
          </Tooltip>
          <Tooltip title="复制作答文本">
            <Button size="small" icon={<ClipboardCopy size={13} />} onClick={handleCopy} />
          </Tooltip>
          <Tooltip title="清空本题作答">
            <Button size="small" danger icon={<Eraser size={13} />} onClick={handleClear} />
          </Tooltip>
        </div>
      </div>

      {/* 格纸主体 */}
      <div
        ref={wrapRef}
        className={['min-h-0 flex-1 overflow-auto', compact ? 'px-2 py-2.5 sm:px-3' : 'px-2 py-3 sm:px-4'].join(' ')}
      >
        <div
          ref={paperRef}
          className={[
            'relative mx-auto w-full max-w-full overflow-hidden rounded-[8px] border-2 border-[#aeb6c4] bg-white p-1.5 shadow-[0_1px_2px_rgba(16,24,40,.08),0_8px_22px_rgba(16,24,40,.08)] sm:p-2.5',
            compact ? 'max-w-[780px]' : 'max-w-[920px]',
          ].join(' ')}
        >
          <div className="relative" data-focus={focused ? 'true' : 'false'}>
            <div
              className="relative grid select-none"
              style={{
                gridTemplateColumns: `repeat(${COLS_FIXED}, ${cell}px)`,
                fontSize: Math.max(10, cell * 0.52),
              }}
              aria-hidden="true"
            >
              {Array.from({ length: rows * COLS_FIXED }, (_, index) => {
                const char = text[index]
                const isNewline = char === '\n'
                const firstRow = index < COLS_FIXED
                const firstCol = index % COLS_FIXED === 0
                const selected = !!sel && index >= sel.start && index < sel.end
                const isMilestone = wordLimit && index + 1 === wordLimit
                return (
                  <div
                    key={index}
                    className={[
                      'relative grid place-items-center border-b border-r border-line text-ink',
                      firstRow ? 'border-t-[1.5px]' : '',
                      firstCol ? 'border-l-[1.5px]' : '',
                      selected ? 'bg-[#dbeafe]' : '',
                      isMilestone ? 'bg-amber-50/80' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{ height: cell, width: cell }}
                    onPointerDown={(event) => {
                      event.preventDefault()
                      placeCaret(index)
                    }}
                  >
                    {isNewline ? '' : (char ?? '')}
                    {isMilestone ? (
                      <span className="pointer-events-none absolute bottom-0 right-0.5 text-[8px] font-bold leading-none text-amber-600">
                        {wordLimit}
                      </span>
                    ) : null}
                  </div>
                )
              })}
            </div>

            <textarea
              ref={editorRef}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              className="absolute inset-0 h-full w-full resize-none border-0 bg-transparent p-0 outline-none"
              style={{
                fontSize: cell,
                lineHeight: 1,
                letterSpacing: 0,
                wordBreak: 'break-all',
                opacity: 0,
                caretColor: 'transparent',
              }}
              aria-label="闯关方格答题区"
              onMouseDown={(event) => {
                const box = event.currentTarget.getBoundingClientRect()
                const col = Math.max(0, Math.min(COLS_FIXED - 1, Math.floor((event.clientX - box.left) / cell)))
                const row = Math.max(0, Math.floor((event.clientY - box.top) / cell))
                placeCaret(Math.min(row * COLS_FIXED + col, rows * COLS_FIXED - 1))
              }}
              onCompositionStart={() => {
                composingRef.current = true
              }}
              onCompositionEnd={() => {
                composingRef.current = false
                const next = toBlanks(editorRef.current?.value ?? '')
                if (next === text) {
                  updateCaret()
                  return
                }
                pushUndo(text)
                setText(next)
                setRows((value) => Math.max(value, Math.ceil(next.length / COLS_FIXED) + 3))
                scheduleSave(next)
                requestAnimationFrame(() => {
                  collapseSelection()
                  updateCaret()
                })
              }}
              onInput={() => {
                if (composingRef.current) return
                setSel(null)
                const next = toBlanks(editorRef.current?.value ?? '')
                if (next === text) return
                pushUndo(text)
                setText(next)
                setRows((value) => Math.max(value, Math.ceil(next.length / COLS_FIXED) + 3))
                updateCaret()
                scheduleSave(next)
              }}
              onSelect={() => {
                const editor = editorRef.current
                if (!editor || composingRef.current) return
                const start = editor.selectionStart ?? 0
                const end = editor.selectionEnd ?? 0
                if (start !== end) {
                  setSel({ start, end })
                  return
                }
                setSel(null)
                updateCaret()
              }}
              onClick={() => {
                if (!composingRef.current) updateCaret()
              }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(event) => {
                if (composingRef.current) return
                const meta = event.metaKey || event.ctrlKey
                if (meta && event.key.toLowerCase() === 'z') {
                  event.preventDefault()
                  undo()
                  return
                }
                if (meta || event.shiftKey) return
                const editorNow = editorRef.current
                const hasSelection =
                  !!editorNow && (editorNow.selectionStart ?? 0) !== (editorNow.selectionEnd ?? 0)
                if (hasSelection && (event.key === 'Backspace' || event.key === 'Delete')) return
                if (
                  event.key === 'ArrowLeft' ||
                  event.key === 'ArrowRight' ||
                  event.key === 'ArrowUp' ||
                  event.key === 'ArrowDown' ||
                  event.key === 'Home' ||
                  event.key === 'End'
                ) {
                  event.preventDefault()
                  moveCaret(event.key)
                  return
                }
                if (event.key === 'Enter') {
                  event.preventDefault()
                  const editor = editorRef.current
                  if (!editor) return
                  const pos = editor.selectionStart ?? 0
                  const pad = COLS_FIXED - (pos % COLS_FIXED)
                  const current = editor.value
                  const next = current.slice(0, pos) + BLANK.repeat(pad) + current.slice(pos)
                  pushUndo(text)
                  setText(next)
                  editor.value = next
                  scheduleSave(next)
                  placeCaret(pos + pad)
                  return
                }
                if (event.key === 'Backspace' && deleteSmart(-1)) {
                  event.preventDefault()
                  return
                }
                if (event.key === 'Delete' && deleteSmart(1)) {
                  event.preventDefault()
                }
              }}
            />

            {caret && focused ? (
              <div
                ref={caretRef}
                className="pointer-events-none absolute left-0 top-0 z-10 animate-pulse border-2 border-brand bg-brand/15"
                style={{
                  transform: `translate(${caret.col * cell}px, ${caret.row * cell}px)`,
                  width: cell,
                  height: cell,
                  boxShadow: '0 0 0 1px rgba(255,255,255,.9) inset',
                }}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
