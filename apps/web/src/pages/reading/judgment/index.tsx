import { type ReactNode } from 'react'
import S1 from './sections/overview'
import S2 from './sections/core'
import S3 from './sections/mod1'
import S4 from './sections/mod2'
import S5 from './sections/mod5'
import S6 from './sections/cheat'
import S7 from './sections/workflow'
import S8 from './sections/plan'
import S9 from './sections/progress'
import ReadingPage from '@/components/features/ReadingPage'
import { findModuleByPath } from '@/router/routeRegistry'
import type { SectionContent } from '@/types/content'
import { useStudyMode } from './hooks/useStudyMode'
import './module.css'

/** 该模块的元信息，缺失说明路由表与目录不同步。 */
const meta = findModuleByPath('/judgment')

/** 章节内容表：顺序即页面顺序，侧栏锚点由 ReadingPage 自动生成。 */
const sections: SectionContent[] = [
  {
    id: 'overview',
    title: '学习地图',
    icon: '0',
    tag: undefined,
    content: <S1 />,
  },
  {
    id: 'core',
    title: '总纲 · 两个要求，一个核心词',
    icon: '★',
    tag: undefined,
    content: <S2 />,
  },
  {
    id: 'mod1',
    title: '模块一 · 必然性推理（逻辑判断）',
    icon: '一',
    tag: undefined,
    content: <S3 />,
  },
  {
    id: 'mod2',
    title: '模块二 · 可能性推理（加强削弱）',
    icon: '二',
    tag: undefined,
    content: <S4 />,
  },
  {
    id: 'mod5',
    title: '模块三 · 定义判断',
    icon: '三',
    tag: undefined,
    content: <S5 />,
  },
  {
    id: 'cheat',
    title: '口诀速记卡',
    icon: '⚡',
    tag: undefined,
    content: <S6 />,
  },
  {
    id: 'workflow',
    title: '考场做题流程',
    icon: '⌛',
    tag: undefined,
    content: <S7 />,
  },
  {
    id: 'plan',
    title: '备考节奏建议',
    icon: '📅',
    tag: undefined,
    content: <S8 />,
  },
  {
    id: 'progress',
    title: '我的学习进度',
    icon: '✅',
    tag: undefined,
    content: <S9 />,
  },
]

/**
 * 判断推理模块页面。
 *
 * @returns 阅读页骨架与学习/自测模式切换栏。
 */
export default function Page(): ReactNode {
  const { mode, setMode, containerRef } = useStudyMode()
  if (!meta) return null

  return (
    <div ref={containerRef} className={mode === 'quiz' ? 'judgment-quiz-mode' : undefined}>
      <div className="container" style={{ paddingBottom: 0 }}>
        <div className="judgment-toolbar" role="region" aria-label="例题阅读模式切换">
          <div>
            <b>刷题复习模式：</b>
            <span className="judgment-toolbar-hint">
              {mode === 'quiz'
                ? '已遮罩所有例题解析，点击任意题目的解析区可单独翻开核对'
                : '当前完整展开全部解析，切到「自测模式」可先独立思考再看解析'}
            </span>
          </div>
          <div className="judgment-mode-group">
            <button
              type="button"
              className={mode === 'study' ? 'judgment-mode-btn is-active' : 'judgment-mode-btn'}
              aria-pressed={mode === 'study'}
              onClick={() => setMode('study')}
            >
              学习模式
            </button>
            <button
              type="button"
              className={mode === 'quiz' ? 'judgment-mode-btn is-active' : 'judgment-mode-btn'}
              aria-pressed={mode === 'quiz'}
              onClick={() => setMode('quiz')}
            >
              自测模式
            </button>
          </div>
        </div>
      </div>

      <ReadingPage meta={meta} sections={sections} scopeClass="legacy-judgment" />
    </div>
  )
}
