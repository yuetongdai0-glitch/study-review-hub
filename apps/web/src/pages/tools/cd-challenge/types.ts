/** 综应 D 类三大题型分类。 */
export type CdCategory = 'bianxi' | 'case' | 'plan'

/** 单道闯关题目数据结构。 */
export interface CdQuestion {
  /** 唯一标识，如 bianxi-01 / case-01 / plan-01。 */
  id: string
  /** 所属题型。 */
  category: CdCategory
  /** 题型内序号（1 起）。 */
  index: number
  /** 细分题型标签，如“直言式”“评价类 · 有限制”“主题班会”。 */
  subtype: string
  /** 选题列表展示的简短标题。 */
  title: string
  /** 版式：short 为上题下格纸，long 为左材料批注 + 右格纸。 */
  layout: 'short' | 'long'
  /** 长材料正文（按段换行）。 */
  material?: string
  /** 题干或具体设问任务。 */
  question: string
  /** 作答要求原文（含字数限制）。 */
  requirement?: string
  /** 解析出的字数上限（如 300 / 400 / 600 / 800）。 */
  wordLimit?: number
  /** 讲解思路（按步骤拆解：审题定位、核心辨点/角度、答题框架）。 */
  thinking: string[]
  /** 参考答案正文（按段换行）。 */
  answer: string
}

/** 材料批注单条笔迹。 */
export interface InkStroke {
  /** 工具类型：细笔 / 荧光笔 / 橡皮。 */
  t: 'pen' | 'highlighter' | 'eraser'
  /** 十六进制颜色。 */
  c: string
  /** 线宽（基准像素）。 */
  w: number
  /** 扁平化坐标序列 [x0, y0, x1, y1, ...]。 */
  p: number[]
}

/** 题型元信息。 */
export interface CdCategoryMeta {
  key: CdCategory
  label: string
  shortLabel: string
  fileName: string
  expectedCount: number
}

export const CD_CATEGORIES: CdCategoryMeta[] = [
  { key: 'bianxi', label: '辨析题', shortLabel: '辨析', fileName: 'bianxi.json', expectedCount: 50 },
  { key: 'case', label: '案例分析', shortLabel: '案例', fileName: 'case.json', expectedCount: 99 },
  { key: 'plan', label: '教育方案', shortLabel: '方案', fileName: 'plan.json', expectedCount: 50 },
]
