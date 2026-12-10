import { type ReactNode } from 'react'
import S1 from './sections/s0'
import S2 from './sections/s1'
import S3 from './sections/s2'
import S4 from './sections/s3'
import S5 from './sections/s4'
import S6 from './sections/s5'
import S7 from './sections/s6'
import S8 from './sections/s7'
import S9 from './sections/s8'
import ReadingPage from '@/components/features/ReadingPage'
import { findModuleByPath } from '@/router/routeRegistry'
import type { SectionContent } from '@/types/content'
import './module.css'

/** 该模块的元信息，缺失说明路由表与目录不同步。 */
const meta = findModuleByPath('/comprehensive-a')

/** 章节内容表：按“导学 → 底层方法 → 五大题型 → 素材库 → 考场实战”排布，侧栏锚点由 ReadingPage 自动生成。 */
const sections: SectionContent[] = [
  {
    id: 's0',
    title: '导学：综应A考什么与 2026 考情',
    icon: '0',
    tag: '2026大纲',
    content: <S1 />,
  },
  {
    id: 's1',
    title: '底层方法：答案是怎么"长"出来的',
    icon: '1',
    tag: '万能四步',
    content: <S2 />,
  },
  {
    id: 's2',
    title: '归纳概括（要素提炼）',
    icon: '2',
    tag: '拆—并—收',
    content: <S3 />,
  },
  {
    id: 's3',
    title: '提出对策（解决问题）',
    icon: '3',
    tag: '十层面兜底',
    content: <S4 />,
  },
  {
    id: 's4',
    title: '应急处理',
    icon: '4',
    tag: '控场→长对',
    content: <S5 />,
  },
  {
    id: 's5',
    title: '沟通协调',
    icon: '5',
    tag: '情→理→行',
    content: <S6 />,
  },
  {
    id: 's6',
    title: '公文写作（应用文）',
    icon: '6',
    tag: '全格式模板',
    content: <S7 />,
  },
  {
    id: 's7',
    title: '规范表达素材库',
    icon: '7',
    tag: '高频速查',
    content: <S8 />,
  },
  {
    id: 's8',
    title: '考场实战与急救卡',
    icon: '8',
    tag: '120分钟',
    content: <S9 />,
  },
]

/**
 * 综应 A 类模块页面。
 *
 * @returns 接入统一阅读增强层与学习/自测模式的阅读页。
 */
export default function Page(): ReactNode {
  if (!meta) return null
  return <ReadingPage meta={meta} sections={sections} scopeClass="legacy-comprehensive-a" enhanced enableStudyMode />
}
