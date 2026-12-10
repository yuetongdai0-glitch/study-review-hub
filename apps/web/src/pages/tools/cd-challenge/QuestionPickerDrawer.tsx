import { Drawer, Input, Segmented } from 'antd'
import { CheckCircle2, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { CdQuestion } from './types'

export interface QuestionPickerDrawerProps {
  open: boolean
  categoryLabel: string
  questions: CdQuestion[]
  currentId: string
  answeredIds: Set<string>
  onSelect: (question: CdQuestion) => void
  onClose: () => void
}

/**
 * 选题抽屉：支持按细分题型筛选、按已答/未答过滤、关键词检索及题号矩阵直达。
 */
export default function QuestionPickerDrawer({
  open,
  categoryLabel,
  questions,
  currentId,
  answeredIds,
  onSelect,
  onClose,
}: QuestionPickerDrawerProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all')
  const [subtypeFilter, setSubtypeFilter] = useState<string>('全部')
  const [keyword, setKeyword] = useState('')

  const subtypes = useMemo(() => {
    const set = new Set<string>()
    for (const q of questions) set.add(q.subtype)
    return ['全部', ...set]
  }, [questions])

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    return questions.filter((q) => {
      if (subtypeFilter !== '全部' && q.subtype !== subtypeFilter) return false
      const done = answeredIds.has(q.id)
      if (statusFilter === 'done' && !done) return false
      if (statusFilter === 'todo' && done) return false
      if (kw) {
        const hay = `${q.index} ${q.title} ${q.subtype} ${q.question} ${q.material ?? ''}`.toLowerCase()
        if (!hay.includes(kw)) return false
      }
      return true
    })
  }, [questions, subtypeFilter, statusFilter, keyword, answeredIds])

  const doneCount = useMemo(
    () => questions.filter((q) => answeredIds.has(q.id)).length,
    [questions, answeredIds],
  )

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width={460}
      title={
        <div className="flex items-center gap-2">
          <span>{categoryLabel} · 选题目录</span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-num text-[11.5px] font-normal text-emerald-700">
            已答 {doneCount} / {questions.length}
          </span>
        </div>
      }
      styles={{ body: { padding: '14px 16px' } }}
    >
      {/* 搜索与状态筛选 */}
      <div className="mb-3 flex flex-col gap-2">
        <Input
          size="small"
          allowClear
          prefix={<Search size={13} className="text-ink-3" />}
          placeholder="搜索题号、关键词或材料内容…"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <Segmented
          size="small"
          block
          value={statusFilter}
          onChange={(v) => setStatusFilter(v as 'all' | 'todo' | 'done')}
          options={[
            { value: 'all', label: `全部 (${questions.length})` },
            { value: 'todo', label: `未答 (${questions.length - doneCount})` },
            { value: 'done', label: `已答 (${doneCount})` },
          ]}
        />
      </div>

      {/* 细分题型快捷标签 */}
      {subtypes.length > 2 ? (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {subtypes.map((sub) => {
            const active = subtypeFilter === sub
            return (
              <button
                key={sub}
                type="button"
                className={[
                  'cursor-pointer rounded-full border px-2.5 py-0.5 text-[11.5px] transition',
                  active
                    ? 'border-brand bg-brand text-white'
                    : 'border-line bg-surface text-ink-2 hover:border-brand/50',
                ].join(' ')}
                onClick={() => setSubtypeFilter(sub)}
              >
                {sub}
              </button>
            )
          })}
        </div>
      ) : null}

      {/* 题号列表 */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center text-[13px] text-ink-3">没有匹配的题目</div>
      ) : (
        <div className="space-y-1.5">
          {filtered.map((q) => {
            const active = q.id === currentId
            const done = answeredIds.has(q.id)
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  onSelect(q)
                  onClose()
                }}
                className={[
                  'flex w-full cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2 text-left transition',
                  active
                    ? 'border-brand bg-brand/[0.06]'
                    : done
                      ? 'border-emerald-200 bg-emerald-50/35 hover:border-emerald-300'
                      : 'border-line bg-surface hover:border-brand/40',
                ].join(' ')}
              >
                <span
                  className={[
                    'mt-0.5 grid h-6 w-7 shrink-0 place-items-center rounded font-num text-[12px] font-semibold',
                    active
                      ? 'bg-brand text-white'
                      : done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-sunken text-ink-2',
                  ].join(' ')}
                >
                  {q.index}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[13px] font-medium text-ink">{q.title}</span>
                    {done ? <CheckCircle2 size={13} className="shrink-0 text-emerald-600" /> : null}
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11.5px] text-ink-3">
                    <span>{q.subtype}</span>
                    {q.wordLimit ? <span className="font-num">限 {q.wordLimit} 字</span> : null}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </Drawer>
  )
}
