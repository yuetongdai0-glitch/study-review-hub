import { App, Button, Tooltip } from 'antd'
import { Eraser, Highlighter, MousePointerClick, Pen, RotateCcw, RotateCw, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { loadInk, saveInk } from './storage'
import type { CdQuestion, InkStroke } from './types'

const UNDO_MAX = 80
const MIN_DIST = 1.2
const SWATCHES = ['#dc2626', '#2563eb', '#d97706', '#059669', '#1f2329']

type DrawTool = 'pen' | 'highlighter' | 'eraser'

function drawStroke(ctx: CanvasRenderingContext2D, stroke: InkStroke) {
  const p = stroke.p
  if (p.length < 2) return
  ctx.save()
  if (stroke.t === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out'
    ctx.globalAlpha = 1
  } else if (stroke.t === 'highlighter') {
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 0.28
  } else {
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 0.92
  }
  ctx.strokeStyle = stroke.c
  ctx.fillStyle = stroke.c
  ctx.lineWidth = stroke.w
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (p.length === 2) {
    ctx.beginPath()
    ctx.arc(p[0], p[1], stroke.w / 2, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.beginPath()
    ctx.moveTo(p[0], p[1])
    for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1])
    ctx.stroke()
  }
  ctx.restore()
}

export interface AnnotatedMaterialProps {
  question: CdQuestion
}

/**
 * 可圈画、划重点、橡皮擦除、撤销/重做的材料阅读面板。
 *
 * 画布覆在材料内容层上并跟随滚动，保证笔迹始终紧贴所圈画的文字；
 * 按题目 ID 自动缓存笔迹。
 */
export default function AnnotatedMaterial({ question }: AnnotatedMaterialProps) {
  const { message } = App.useApp()
  const contentRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const strokesRef = useRef<InkStroke[]>([])
  const undoRef = useRef<InkStroke[][]>([])
  const redoRef = useRef<InkStroke[][]>([])
  const currentRef = useRef<InkStroke | null>(null)
  const activeIdRef = useRef<number | null>(null)
  const dprRef = useRef(1)
  const saveTimerRef = useRef(0)
  const questionIdRef = useRef(question.id)
  questionIdRef.current = question.id

  const [annotate, setAnnotate] = useState(true)
  const [tool, setTool] = useState<DrawTool>('pen')
  const [color, setColor] = useState('#dc2626')
  const [historyTick, setHistoryTick] = useState(0)

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = dprRef.current
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    for (const s of strokesRef.current) drawStroke(ctx, s)
  }, [])

  const syncCanvasSize = useCallback(() => {
    const box = contentRef.current
    const canvas = canvasRef.current
    if (!box || !canvas) return
    const w = Math.max(1, Math.round(box.clientWidth))
    const h = Math.max(1, Math.round(box.scrollHeight))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    dprRef.current = dpr
    const pw = Math.round(w * dpr)
    const ph = Math.round(h * dpr)
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw
      canvas.height = ph
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
    }
    redraw()
  }, [redraw])

  /* 切题时加载该题笔迹并重算画布高度。 */
  useEffect(() => {
    window.clearTimeout(saveTimerRef.current)
    strokesRef.current = loadInk(question.id)
    undoRef.current = []
    redoRef.current = []
    currentRef.current = null
    activeIdRef.current = null
    setHistoryTick((v) => v + 1)
    const raf = requestAnimationFrame(syncCanvasSize)
    return () => cancelAnimationFrame(raf)
  }, [question.id, syncCanvasSize])

  /* 容器尺寸变化时自动适配并重绘。 */
  useEffect(() => {
    const box = contentRef.current
    if (!box) return
    const ro = new ResizeObserver(syncCanvasSize)
    ro.observe(box)
    return () => ro.disconnect()
  }, [syncCanvasSize])

  const scheduleSave = useCallback(() => {
    const id = questionIdRef.current
    window.clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(() => {
      saveInk(id, strokesRef.current)
    }, 350)
  }, [])

  function pointOf(event: { clientX: number; clientY: number }): [number, number] {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return [0, 0]
    return [
      Math.round((event.clientX - rect.left) * 10) / 10,
      Math.round((event.clientY - rect.top) * 10) / 10,
    ]
  }

  function onPointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!annotate) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (activeIdRef.current !== null) return
    activeIdRef.current = event.pointerId

    const [x, y] = pointOf(event)
    const width = tool === 'eraser' ? 20 : tool === 'highlighter' ? 16 : 2.6
    const stroke: InkStroke = { t: tool, c: color, w: width, p: [x, y] }
    currentRef.current = stroke

    const ctx = canvasRef.current?.getContext('2d')
    if (ctx) {
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0)
      drawStroke(ctx, stroke)
    }
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // 忽略
    }
  }

  function onPointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    const stroke = currentRef.current
    if (!stroke || event.pointerId !== activeIdRef.current) return
    const [x, y] = pointOf(event)
    const lx = stroke.p[stroke.p.length - 2]
    const ly = stroke.p[stroke.p.length - 1]
    if ((x - lx) ** 2 + (y - ly) ** 2 < MIN_DIST * MIN_DIST) return
    stroke.p.push(x, y)

    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    if (stroke.t === 'highlighter') {
      // 荧光笔重绘整条避免折点叠色加深
      redraw()
      ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0)
      drawStroke(ctx, stroke)
      return
    }
    ctx.save()
    ctx.setTransform(dprRef.current, 0, 0, dprRef.current, 0, 0)
    ctx.globalCompositeOperation = stroke.t === 'eraser' ? 'destination-out' : 'source-over'
    ctx.globalAlpha = stroke.t === 'eraser' ? 1 : 0.92
    ctx.strokeStyle = stroke.c
    ctx.lineWidth = stroke.w
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(lx, ly)
    ctx.lineTo(x, y)
    ctx.stroke()
    ctx.restore()
  }

  function onPointerUp(event: React.PointerEvent<HTMLCanvasElement>) {
    const stroke = currentRef.current
    if (!stroke || event.pointerId !== activeIdRef.current) return
    activeIdRef.current = null
    currentRef.current = null

    undoRef.current.push([...strokesRef.current])
    if (undoRef.current.length > UNDO_MAX) undoRef.current.shift()
    redoRef.current = []
    strokesRef.current = [...strokesRef.current, stroke]
    setHistoryTick((v) => v + 1)
    scheduleSave()
  }

  function undo() {
    const prev = undoRef.current.pop()
    if (!prev) return
    redoRef.current.push([...strokesRef.current])
    strokesRef.current = prev
    redraw()
    setHistoryTick((v) => v + 1)
    scheduleSave()
  }

  function redo() {
    const next = redoRef.current.pop()
    if (!next) return
    undoRef.current.push([...strokesRef.current])
    strokesRef.current = next
    redraw()
    setHistoryTick((v) => v + 1)
    scheduleSave()
  }

  function clearInk() {
    if (!strokesRef.current.length) return
    undoRef.current.push([...strokesRef.current])
    redoRef.current = []
    strokesRef.current = []
    redraw()
    setHistoryTick((v) => v + 1)
    scheduleSave()
    message.success('已清空本题涂画（可点击撤销恢复）')
  }

  const canUndo = undoRef.current.length > 0 && historyTick >= 0
  const canRedo = redoRef.current.length > 0 && historyTick >= 0
  const hasInk = strokesRef.current.length > 0 && historyTick >= 0

  const materialParagraphs = (question.material ?? '')
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
  const questionParagraphs = question.question
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <div className="flex h-full min-h-0 flex-col border-r border-line bg-surface">
      {/* 批注工具条 */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-surface px-3 py-1.5">
        <Tooltip title={annotate ? '当前可圈画材料（点击切回纯滚动）' : '当前为纯滚动模式（点击开启圈画）'}>
          <Button
            size="small"
            type={!annotate ? 'primary' : 'default'}
            icon={<MousePointerClick size={13} />}
            onClick={() => setAnnotate((v) => !v)}
          >
            <span className="hidden text-[11.5px] sm:inline">{annotate ? '批注中' : '仅滚动'}</span>
          </Button>
        </Tooltip>

        <Tooltip title="红笔/细笔圈画">
          <Button
            size="small"
            type={annotate && tool === 'pen' ? 'primary' : 'default'}
            icon={<Pen size={13} />}
            onClick={() => {
              setAnnotate(true)
              setTool('pen')
            }}
          />
        </Tooltip>

        <Tooltip title="荧光笔划重点">
          <Button
            size="small"
            type={annotate && tool === 'highlighter' ? 'primary' : 'default'}
            icon={<Highlighter size={13} />}
            onClick={() => {
              setAnnotate(true)
              setTool('highlighter')
            }}
          />
        </Tooltip>

        <Tooltip title="橡皮擦除笔迹">
          <Button
            size="small"
            type={annotate && tool === 'eraser' ? 'primary' : 'default'}
            icon={<Eraser size={13} />}
            onClick={() => {
              setAnnotate(true)
              setTool('eraser')
            }}
          />
        </Tooltip>

        <span className="mx-0.5 h-4 w-px bg-line" />

        <div className="flex items-center gap-1">
          {SWATCHES.map((swatch) => (
            <button
              key={swatch}
              type="button"
              aria-label={`批注颜色 ${swatch}`}
              className="h-5 w-5 rounded-full transition"
              style={{
                background: swatch,
                boxShadow:
                  annotate && tool !== 'eraser' && color === swatch
                    ? '0 0 0 2px #fff, 0 0 0 3.5px var(--accent)'
                    : undefined,
              }}
              onClick={() => {
                setAnnotate(true)
                if (tool === 'eraser') setTool('pen')
                setColor(swatch)
              }}
            />
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1">
          <Tooltip title="撤销上一笔">
            <Button size="small" icon={<RotateCcw size={13} />} disabled={!canUndo} onClick={undo} />
          </Tooltip>
          <Tooltip title="重做">
            <Button size="small" icon={<RotateCw size={13} />} disabled={!canRedo} onClick={redo} />
          </Tooltip>
          <Tooltip title="清空本题涂画（可撤销）">
            <Button size="small" danger icon={<Trash2 size={13} />} disabled={!hasInk} onClick={clearInk} />
          </Tooltip>
        </div>
      </div>

      {/* 可滚动材料区 + 同步滚动的涂画画布 */}
      <div className="min-h-0 flex-1 overflow-y-auto bg-[#fcfcfd]">
        <div ref={contentRef} className="relative min-h-full px-5 py-5 sm:px-7 sm:py-6">
          {/* 题号与细分标签 */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded bg-brand/10 px-2 py-0.5 font-num text-[12px] font-semibold text-brand">
              第 {question.index} 题
            </span>
            <span className="rounded bg-sunken px-2 py-0.5 text-[12px] text-ink-2">
              {question.subtype}
            </span>
            {question.wordLimit ? (
              <span className="rounded bg-amber-50 px-2 py-0.5 font-num text-[12px] text-amber-700">
                限 {question.wordLimit} 字
              </span>
            ) : null}
          </div>

          {/* 材料正文 */}
          {materialParagraphs.length > 0 ? (
            <div className="mb-5 space-y-3 text-[15px] leading-[1.95] text-ink">
              {materialParagraphs.map((para, idx) => (
                <p key={idx} className="m-0 indent-[2em]">
                  {para}
                </p>
              ))}
            </div>
          ) : null}

          {/* 设问与要求 */}
          <div className="rounded-lg border border-brand/20 bg-brand/[0.03] px-4 py-3.5">
            <div className="mb-1.5 text-[12.5px] font-semibold text-brand">作答任务</div>
            <div className="space-y-1.5 text-[14.5px] font-medium leading-[1.8] text-ink">
              {questionParagraphs.map((para, idx) => (
                <p key={idx} className="m-0">
                  {para}
                </p>
              ))}
            </div>
            {question.requirement ? (
              <p className="mb-0 mt-2.5 border-t border-brand/10 pt-2 text-[13px] leading-[1.7] text-ink-2">
                {question.requirement}
              </p>
            ) : null}
          </div>

          {/* 批注画布层：与内容同宽高，滚动时笔迹与文字严格对齐 */}
          <canvas
            ref={canvasRef}
            className="absolute left-0 top-0"
            style={{
              pointerEvents: annotate ? 'auto' : 'none',
              touchAction: annotate ? 'none' : 'auto',
              cursor: annotate ? (tool === 'eraser' ? 'cell' : 'crosshair') : 'default',
            }}
            aria-label="材料圈画批注层"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          />
        </div>
      </div>
    </div>
  )
}
