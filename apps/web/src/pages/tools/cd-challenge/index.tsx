import { Button, Segmented, Spin, Tooltip } from 'antd'
import { ChevronLeft, ChevronRight, Eye, ListOrdered, PenTool } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSectionStore } from '@/store/sectionStore'
import AnnotatedMaterial from './AnnotatedMaterial'
import AnswerDrawer from './AnswerDrawer'
import ChallengeGrid from './ChallengeGrid'
import QuestionPickerDrawer from './QuestionPickerDrawer'
import { loadAnsweredIds, loadSession, saveSession } from './storage'
import { CD_CATEGORIES, type CdCategory, type CdQuestion } from './types'

/**
 * 综应 D 闯关练习页。
 *
 * - 随时切换三大题型（辨析 50 题 / 案例分析 100 题 / 教育方案 50 题）与任意题号；
 * - 长材料题自动一分为二：左侧支持圈画/荧光笔/橡皮/撤销的材料区，右侧方格答题纸；
 * - 短题干题采用上题下格纸布局；
 * - 每道题的作答文本与材料涂画按题号自动缓存，参考答案与讲解思路默认隐藏。
 */
export default function CdChallengePage() {
  const register = useSectionStore((state) => state.register)
  const clear = useSectionStore((state) => state.clear)

  const initial = useMemo(() => loadSession(), [])
  const [category, setCategory] = useState<CdCategory>(initial.category)
  const [bankMap, setBankMap] = useState<Partial<Record<CdCategory, CdQuestion[]>>>({})
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [currentId, setCurrentId] = useState<string>(initial.questionId ?? '')
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(() => loadAnsweredIds())
  const [pickerOpen, setPickerOpen] = useState(false)
  const [answerOpen, setAnswerOpen] = useState(false)
  /** 窄屏（手机）在长材料题下切换“阅读材料”与“方格作答”。 */
  const [mobilePane, setMobilePane] = useState<'material' | 'grid'>('material')

  useEffect(() => {
    register('/cd-challenge', [])
    return () => clear('/cd-challenge')
  }, [register, clear])

  /* 锁死外层文档滚动，保证分屏双区各自独立滚动。 */
  useEffect(() => {
    const root = document.documentElement
    const prevHtml = root.style.overflow
    const prevBody = document.body.style.overflow
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      root.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [])

  /* 按题型懒加载 JSON 题库。 */
  useEffect(() => {
    if (bankMap[category]) return
    const meta = CD_CATEGORIES.find((c) => c.key === category)
    if (!meta) return
    let cancelled = false
    setLoading(true)
    setLoadError('')
    const url = `${import.meta.env.BASE_URL}data/cd-challenge/${meta.fileName}`
    fetch(url, { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<CdQuestion[]>
      })
      .then((list) => {
        if (cancelled) return
        setBankMap((prev) => ({ ...prev, [category]: list }))
      })
      .catch(() => {
        if (!cancelled) setLoadError('题库加载失败，请刷新重试')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [category, bankMap])

  const questions = bankMap[category] ?? []

  /* 切题型或题库加载完成后，自动定位到合法题目。 */
  useEffect(() => {
    if (!questions.length) return
    const exists = questions.some((q) => q.id === currentId)
    if (!exists) {
      const nextId = questions[0].id
      setCurrentId(nextId)
      saveSession(category, nextId)
    }
  }, [category, questions, currentId])

  const currentIdx = useMemo(
    () => Math.max(0, questions.findIndex((q) => q.id === currentId)),
    [questions, currentId],
  )
  const currentQuestion = questions[currentIdx]

  const selectQuestion = useCallback(
    (q: CdQuestion) => {
      setCurrentId(q.id)
      setAnswerOpen(false)
      setMobilePane('material')
      saveSession(q.category, q.id)
    },
    [],
  )

  const handleCategoryChange = useCallback(
    (nextCat: CdCategory) => {
      setCategory(nextCat)
      setAnswerOpen(false)
      setMobilePane('material')
      const cachedList = bankMap[nextCat]
      const nextId = cachedList?.[0]?.id ?? ''
      setCurrentId(nextId)
      saveSession(nextCat, nextId)
    },
    [bankMap],
  )

  const handleAnsweredChange = useCallback((id: string, hasContent: boolean) => {
    setAnsweredIds((prev) => {
      const had = prev.has(id)
      if (had === hasContent) return prev
      const next = new Set(prev)
      if (hasContent) next.add(id)
      else next.delete(id)
      return next
    })
  }, [])

  const currentMeta = CD_CATEGORIES.find((c) => c.key === category) ?? CD_CATEGORIES[0]
  const categoryDoneCount = useMemo(
    () => questions.filter((q) => answeredIds.has(q.id)).length,
    [questions, answeredIds],
  )

  const goPrev = () => {
    if (currentIdx > 0) selectQuestion(questions[currentIdx - 1])
  }
  const goNext = () => {
    if (currentIdx < questions.length - 1) selectQuestion(questions[currentIdx + 1])
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-sunken">
      {/* 顶部闯关控制栏 */}
      <header className="flex flex-wrap items-center gap-2 border-b border-line bg-surface px-3 py-2">
        <Segmented
          size="small"
          value={category}
          onChange={(v) => handleCategoryChange(v as CdCategory)}
          options={CD_CATEGORIES.map((c) => ({
            value: c.key,
            label: `${c.shortLabel} (${bankMap[c.key]?.length ?? c.expectedCount})`,
          }))}
        />

        <span className="hidden h-4 w-px bg-line sm:inline-block" />

        {/* 题号直达 + 上一题/下一题 */}
        <div className="flex items-center gap-1">
          <Tooltip title="上一题">
            <Button
              size="small"
              icon={<ChevronLeft size={14} />}
              disabled={!currentQuestion || currentIdx <= 0}
              onClick={goPrev}
            />
          </Tooltip>
          <Button
            size="small"
            icon={<ListOrdered size={13} />}
            onClick={() => setPickerOpen(true)}
            disabled={!questions.length}
          >
            {currentQuestion ? (
              <span className="font-num">
                第 {currentQuestion.index} / {questions.length} 题
                <span className="hidden text-ink-3 md:inline"> · {currentQuestion.subtype}</span>
              </span>
            ) : (
              '选题'
            )}
          </Button>
          <Tooltip title="下一题">
            <Button
              size="small"
              icon={<ChevronRight size={14} />}
              disabled={!currentQuestion || currentIdx >= questions.length - 1}
              onClick={goNext}
            />
          </Tooltip>
        </div>

        <span className="hidden rounded-full bg-emerald-50 px-2.5 py-0.5 font-num text-[11.5px] text-emerald-700 md:inline">
          本类已答 {categoryDoneCount} / {questions.length || currentMeta.expectedCount}
        </span>

        {/* 右侧：默认隐藏的讲解思路与参考答案开关 */}
        <div className="ml-auto flex items-center gap-1.5">
          <Button
            size="small"
            type="primary"
            ghost
            icon={<Eye size={13} />}
            disabled={!currentQuestion}
            onClick={() => setAnswerOpen(true)}
          >
            讲解思路与答案
          </Button>
        </div>
      </header>

      {/* 主作答区 */}
      {loading && !currentQuestion ? (
        <div className="grid flex-1 place-items-center">
          <Spin tip="正在加载题库…" />
        </div>
      ) : loadError ? (
        <div className="grid flex-1 place-items-center text-[13.5px] text-red-600">{loadError}</div>
      ) : !currentQuestion ? (
        <div className="grid flex-1 place-items-center text-[13.5px] text-ink-3">暂无题目数据</div>
      ) : currentQuestion.layout === 'long' ? (
        /* 长材料版式：桌面端左右分屏（左材料可涂画 + 右方格纸），移动端顶部双页签切换 */
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="border-b border-line bg-surface px-3 py-1.5 lg:hidden">
            <Segmented
              size="small"
              block
              value={mobilePane}
              onChange={(v) => setMobilePane(v as 'material' | 'grid')}
              options={[
                { value: 'material', label: '阅读材料（可涂画）' },
                { value: 'grid', label: '方格纸作答' },
              ]}
            />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
            <div className={['min-h-0 flex-col', mobilePane === 'material' ? 'flex' : 'hidden lg:flex'].join(' ')}>
              <AnnotatedMaterial question={currentQuestion} />
            </div>
            <div className={['min-h-0 flex-col', mobilePane === 'grid' ? 'flex' : 'hidden lg:flex'].join(' ')}>
              <ChallengeGrid
                questionId={currentQuestion.id}
                wordLimit={currentQuestion.wordLimit}
                onAnsweredChange={handleAnsweredChange}
                compact
              />
            </div>
          </div>
        </div>
      ) : (
        /* 短题干版式：上题目卡片 + 下方格纸 */
        <div className="flex min-h-0 flex-1 flex-col">
          <section className="max-h-[38vh] shrink-0 overflow-y-auto border-b border-line bg-surface px-4 py-3.5 sm:px-6">
            <div className="mx-auto max-w-[920px]">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded bg-brand/10 px-2 py-0.5 font-num text-[12px] font-semibold text-brand">
                  <PenTool size={12} />
                  第 {currentQuestion.index} 题
                </span>
                <span className="rounded bg-sunken px-2 py-0.5 text-[12px] text-ink-2">
                  {currentQuestion.subtype}
                </span>
                {currentQuestion.wordLimit ? (
                  <span className="rounded bg-amber-50 px-2 py-0.5 font-num text-[12px] text-amber-700">
                    限 {currentQuestion.wordLimit} 字
                  </span>
                ) : null}
              </div>
              {currentQuestion.material ? (
                <p className="mb-2 mt-0 text-[14.5px] leading-[1.8] text-ink-2">{currentQuestion.material}</p>
              ) : null}
              <p className="m-0 text-[15.5px] font-medium leading-[1.85] text-ink">{currentQuestion.question}</p>
              {currentQuestion.requirement ? (
                <p className="mb-0 mt-2 text-[12.5px] text-ink-3">{currentQuestion.requirement}</p>
              ) : null}
            </div>
          </section>
          <div className="min-h-0 flex-1">
            <ChallengeGrid
              questionId={currentQuestion.id}
              wordLimit={currentQuestion.wordLimit}
              onAnsweredChange={handleAnsweredChange}
            />
          </div>
        </div>
      )}

      {/* 选题抽屉 */}
      <QuestionPickerDrawer
        open={pickerOpen}
        categoryLabel={currentMeta.label}
        questions={questions}
        currentId={currentQuestion?.id ?? ''}
        answeredIds={answeredIds}
        onSelect={selectQuestion}
        onClose={() => setPickerOpen(false)}
      />

      {/* 讲解思路与参考答案抽屉（默认隐藏） */}
      {currentQuestion ? (
        <AnswerDrawer open={answerOpen} question={currentQuestion} onClose={() => setAnswerOpen(false)} />
      ) : null}
    </div>
  )
}
