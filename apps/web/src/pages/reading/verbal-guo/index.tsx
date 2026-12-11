import { type ReactNode } from 'react'
import S0 from './sections/overview'
import S1 from './sections/lec1'
import S2 from './sections/lec2'
import S3 from './sections/lec3'
import S4 from './sections/lec4'
import S5 from './sections/lec5'
import S6 from './sections/lec6'
import S7 from './sections/lec7'
import S8 from './sections/lec8'
import S9 from './sections/lec9'
import ReadingPage from '@/components/features/ReadingPage'
import { findModuleByPath } from '@/router/routeRegistry'
import type { SectionContent } from '@/types/content'
import './module.css'

const meta = findModuleByPath('/verbal-guo')

const sections: SectionContent[] = [
  {
    id: 'overview',
    title: '总览 · 郭熙言语解题思维与备考路线',
    icon: '0',
    tag: '先看',
    content: <S0 />,
  },
  {
    id: 'lec1',
    title: '第 1 讲 · 中心理解：转折关系与主题词',
    icon: '1',
    tag: '核心基石',
    content: <S1 />,
  },
  {
    id: 'lec2',
    title: '第 2 讲 · 中心理解：因果、必要条件与正面提对策',
    icon: '2',
    tag: '高频',
    content: <S2 />,
  },
  {
    id: 'lec3',
    title: '第 3 讲 · 中心理解：反面提对策、无对策与并列关系',
    icon: '3',
    tag: '易错',
    content: <S3 />,
  },
  {
    id: 'lec4',
    title: '第 4 讲 · 中心理解分述句与细节判断新考法',
    icon: '4',
    tag: '国考趋势',
    content: <S4 />,
  },
  {
    id: 'lec5',
    title: '第 5 讲 · 语句表达：接语选择与语句填空',
    icon: '5',
    tag: '衔接',
    content: <S5 />,
  },
  {
    id: 'lec6',
    title: '第 6 讲 · 语句排序：三步法与逻辑验证',
    icon: '6',
    tag: '纸老虎',
    content: <S6 />,
  },
  {
    id: 'lec7',
    title: '第 7 讲 · 逻辑填空（一）：词的辨析四维度',
    icon: '7',
    tag: '半壁江山',
    content: <S7 />,
  },
  {
    id: 'lec8',
    title: '第 8 讲 · 逻辑填空（二）：关联关系与有标志解释说明',
    icon: '8',
    tag: '找线索',
    content: <S8 />,
  },
  {
    id: 'lec9',
    title: '第 9 讲 · 逻辑填空（三）：形象表达与无标志对应',
    icon: '9',
    tag: '压轴难点',
    content: <S9 />,
  },
]

export default function Page(): ReactNode {
  if (!meta) return null
  return <ReadingPage meta={meta} sections={sections} scopeClass="legacy-verbal-guo" enhanced enableStudyMode />
}
