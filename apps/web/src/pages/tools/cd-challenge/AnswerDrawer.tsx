import { Button, Drawer } from 'antd'
import { Eye, EyeOff, Lightbulb, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { CdQuestion } from './types'

export interface AnswerDrawerProps {
  open: boolean
  question: CdQuestion
  onClose: () => void
}

/**
 * 讲解思路与参考答案抽屉。
 *
 * 默认关闭；每次打开或切题时，参考答案本身也保持二级折叠（先看讲解思路再看参考答案，
 * 或一键全部展开），帮助做题时真正跟着老师的破题思路思考。
 */
export default function AnswerDrawer({ open, question, onClose }: AnswerDrawerProps) {
  const [showAnswer, setShowAnswer] = useState(false)

  /* 切题或关闭抽屉时自动重置参考答案为隐藏状态。 */
  useEffect(() => {
    setShowAnswer(false)
  }, [question.id, open])

  const answerParagraphs = question.answer
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
  const answerChars = question.answer.replace(/\s/g, '').length

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <span>第 {question.index} 题 · 讲解思路与参考答案</span>
          <span className="rounded bg-sunken px-2 py-0.5 text-[11.5px] font-normal text-ink-2">
            {question.subtype}
          </span>
        </div>
      }
      width={540}
      styles={{ body: { padding: '16px 20px' } }}
    >
      {/* 第一层：讲解思路 */}
      <section className="mb-5 rounded-xl border border-amber-200/80 bg-amber-50/40 p-4">
        <div className="mb-3 flex items-center gap-1.5 text-[14px] font-semibold text-amber-800">
          <Lightbulb size={16} />
          <span>破题与讲解思路</span>
        </div>
        {question.thinking.length > 0 ? (
          <ol className="m-0 space-y-2.5 pl-5 text-[13.5px] leading-[1.8] text-ink">
            {question.thinking.map((step, idx) => (
              <li key={idx} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
        ) : (
          <p className="m-0 text-[13px] text-ink-3">请先结合题干与材料提取核心关键词，再展开下方参考答案核对。</p>
        )}
      </section>

      {/* 第二层：参考答案（默认隐藏，点击展开） */}
      <section className="rounded-xl border border-line bg-surface p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
            <Sparkles size={15} className="text-brand" />
            <span>参考答案</span>
            {showAnswer ? (
              <span className="rounded-full bg-sunken px-2 py-0.5 font-num text-[11.5px] font-normal text-ink-3">
                约 {answerChars} 字
              </span>
            ) : null}
          </div>
          <Button
            size="small"
            type={showAnswer ? 'default' : 'primary'}
            icon={showAnswer ? <EyeOff size={13} /> : <Eye size={13} />}
            onClick={() => setShowAnswer((v) => !v)}
          >
            {showAnswer ? '隐藏参考答案' : '展开参考答案'}
          </Button>
        </div>

        {showAnswer ? (
          <div className="mt-3.5 space-y-2.5 border-t border-line pt-3.5 text-[14px] leading-[1.9] text-ink">
            {answerParagraphs.map((para, idx) => (
              <p key={idx} className="m-0 indent-[2em]">
                {para}
              </p>
            ))}
          </div>
        ) : (
          <p className="mb-0 mt-3 text-[13px] leading-[1.7] text-ink-3">
            参考答案默认隐藏。建议先顺着上方讲解思路在方格纸完成作答，再点击“展开参考答案”逐条核对采分点。
          </p>
        )}
      </section>
    </Drawer>
  )
}
