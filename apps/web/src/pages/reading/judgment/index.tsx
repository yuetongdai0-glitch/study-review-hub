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

  const modeToolbar = (
    <div className="judgment-toolbar" role="region" aria-label="例题解析显示模式">
      <div className="judgment-toolbar-label">
        <span className="judgment-toolbar-title">例题解析</span>
        <span className="judgment-toolbar-sub">
          {mode === 'quiz' ? '已遮罩，点击单题解析可翻开' : '已全部展开，切到自测可先做后看'}
        </span>
      </div>
      <div className="judgment-seg" role="group" aria-label="切换学习或自测模式">
        <button
          type="button"
          className={mode === 'study' ? 'judgment-seg-btn is-active' : 'judgment-seg-btn'}
          aria-pressed={mode === 'study'}
          onClick={() => setMode('study')}
        >
          学习模式
        </button>
        <button
          type="button"
          className={mode === 'quiz' ? 'judgment-seg-btn is-active' : 'judgment-seg-btn'}
          aria-pressed={mode === 'quiz'}
          onClick={() => setMode('quiz')}
        >
          自测模式
        </button>
      </div>
    </div>
  )

  return (
    <div ref={containerRef} className={mode === 'quiz' ? 'judgment-quiz-mode' : undefined}>
      <ReadingPage
        meta={meta}
        sections={sections}
        scopeClass="legacy-judgment"
        beforeSections={modeToolbar}
        enhanced
      />
    </div>
  )
}
