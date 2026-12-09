import { type ReactNode } from 'react'
import S1 from './sections/overview'
import S2 from './sections/central'
import S3 from './sections/logic-fill'
import S4 from './sections/title'
import S5 from './sections/next'
import S6 from './sections/fill-in'
import S7 from './sections/sort'
import S8 from './sections/detail'
import S9 from './sections/review'
import S10 from './sections/summary'
import ReadingPage from '@/components/features/ReadingPage'
import { findModuleByPath } from '@/router/routeRegistry'
import type { SectionContent } from '@/types/content'
import './module.css'

/** 该模块的元信息，缺失说明路由表与目录不同步。 */
const meta = findModuleByPath('/verbal')

/** 章节内容表：顺序即页面顺序，侧栏锚点由 ReadingPage 自动生成。 */
const sections: SectionContent[] = [
  {
    id: 'overview',
    title: '整体概述 · 做题顺序与分层法',
    icon: '0',
    tag: '先看',
    content: <S1 />,
  },
  {
    id: 'central',
    title: '中心理解题（33555 + 264111）',
    icon: '一',
    tag: '核心大头',
    content: <S2 />,
  },
  {
    id: 'logic-fill',
    title: '逻辑填空 · 四维度与常考近义词',
    icon: '二',
    tag: '高频',
    content: <S3 />,
  },
  {
    id: 'title',
    title: '标题拟定 · 主旨标题化',
    icon: '三',
    tag: '必考',
    content: <S4 />,
  },
  {
    id: 'next',
    title: '下文推断 · 三种尾句模式',
    icon: '四',
    tag: '规律强',
    content: <S5 />,
  },
  {
    id: 'fill-in',
    title: '语句填入 · 位置作用与微观细节',
    icon: '五',
    tag: '技巧',
    content: <S6 />,
  },
  {
    id: 'sort',
    title: '语句排序 · 三步法与捆绑',
    icon: '六',
    tag: '捆绑',
    content: <S7 />,
  },
  {
    id: 'detail',
    title: '细节判断 · 七大设错与难题择优',
    icon: '七',
    tag: '细心',
    content: <S8 />,
  },
  {
    id: 'review',
    title: '复盘方法 · 刷题与错题闭环',
    icon: '🔁',
    tag: '闭环',
    content: <S9 />,
  },
  {
    id: 'summary',
    title: '速记口诀 · 考前速览总表',
    icon: '⚡',
    tag: '考前扫',
    content: <S10 />,
  },
]

/**
 * 言语理解与表达模块页面。
 *
 * @returns 接入统一阅读增强与学习/自测模式切换的阅读页。
 */
export default function Page(): ReactNode {
  if (!meta) return null
  return <ReadingPage meta={meta} sections={sections} scopeClass="legacy-verbal" enhanced enableStudyMode />
}
