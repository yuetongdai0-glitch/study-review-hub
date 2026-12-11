import { type ReactNode } from 'react'
import S1 from './sections/overview'
import S2 from './sections/core'
import Mod1Basics from './sections/mod1Basics'
import S3 from './sections/mod1'
import Mod1Truth from './sections/mod1Truth'
import Mod1Syllogism from './sections/mod1Syllogism'
import Mod1Plain from './sections/mod1Plain'
import S4 from './sections/mod2'
import Mod2Models from './sections/mod2Models'
import Mod2Subtypes from './sections/mod2Subtypes'
import S5 from './sections/mod5'
import KuakuaSection from './sections/kuakua'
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

/** 章节内容表：按程意 3+2（14 讲）+ 夸夸刷（10 讲）+ 事业编评价专题精细拆分，侧栏锚点由 ReadingPage 自动生成。 */
const sections: SectionContent[] = [
  {
    id: 'overview',
    title: '学习地图与逻辑总纲',
    icon: '0',
    tag: undefined,
    content: (
      <>
        <S1 />
        <S2 />
      </>
    ),
  },
  {
    id: 'm1-basics',
    title: '必然性① · 直言 / 联言 / 选言 / 假言',
    icon: '1',
    tag: undefined,
    content: <Mod1Basics />,
  },
  {
    id: 'm1-combo',
    title: '必然性② · 直接找矛盾与综合推理',
    icon: '2',
    tag: undefined,
    content: <S3 />,
  },
  {
    id: 'm1-truth',
    title: '必然性③ · 真假话·新下反对与四大套路',
    icon: '3',
    tag: undefined,
    content: <Mod1Truth />,
  },
  {
    id: 'm1-syllogism',
    title: '必然性④ · 三段论（结论画圈/前提排除）',
    icon: '4',
    tag: undefined,
    content: <Mod1Syllogism />,
  },
  {
    id: 'm1-plain',
    title: '必然性⑤ · 朴素逻辑 / 一拖N / 万金油',
    icon: '5',
    tag: undefined,
    content: <Mod1Plain />,
  },
  {
    id: 'm2-causal',
    title: '可能性① · 底层框架与因果论证',
    icon: '6',
    tag: undefined,
    content: <S4 />,
  },
  {
    id: 'm2-models',
    title: '可能性② · 八大论证模型与小模型',
    icon: '7',
    tag: undefined,
    content: <Mod2Models />,
  },
  {
    id: 'm2-subtypes',
    title: '可能性③ · 一般型与前提/解释/结论/评价',
    icon: '8',
    tag: undefined,
    content: <Mod2Subtypes />,
  },
  {
    id: 'm3-def',
    title: '定义判断 · 主体思路与八大要点',
    icon: '9',
    tag: undefined,
    content: <S5 />,
  },
  {
    id: 'kuakua',
    title: '夸夸刷 10 讲与事业编评价专题',
    icon: '10',
    tag: undefined,
    content: <KuakuaSection />,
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
    title: '考场流程、备考建议与进度',
    icon: '✅',
    tag: undefined,
    content: (
      <>
        <S7 />
        <S8 />
        <S9 />
      </>
    ),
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
