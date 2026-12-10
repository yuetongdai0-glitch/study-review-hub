import type { CdCategory, InkStroke } from './types'

const ANSWER_PREFIX = 'cd-challenge:ans:v1:'
const INK_PREFIX = 'cd-challenge:ink:v1:'
const ANSWERED_INDEX_KEY = 'cd-challenge:answered:v1'
const SESSION_KEY = 'cd-challenge:session:v1'
const MAX_STROKES_PER_QUESTION = 600

/** 读取某道题已缓存的格纸作答文本。 */
export function loadAnswer(questionId: string): string {
  try {
    return window.localStorage.getItem(`${ANSWER_PREFIX}${questionId}`) ?? ''
  } catch {
    return ''
  }
}

/** 写入某道题的格纸作答文本，并同步更新“已作答”索引。 */
export function saveAnswer(questionId: string, text: string): boolean {
  const hasContent = text.replace(/[\s\u3000]/g, '').length > 0
  try {
    if (hasContent) {
      window.localStorage.setItem(`${ANSWER_PREFIX}${questionId}`, text)
    } else {
      window.localStorage.removeItem(`${ANSWER_PREFIX}${questionId}`)
    }
    const set = loadAnsweredIds()
    if (hasContent) set.add(questionId)
    else set.delete(questionId)
    window.localStorage.setItem(ANSWERED_INDEX_KEY, JSON.stringify([...set]))
    return true
  } catch {
    return false
  }
}

/** 读取全部已有作答缓存的题目 ID 集合。 */
export function loadAnsweredIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(ANSWERED_INDEX_KEY)
    if (!raw) return new Set()
    const list = JSON.parse(raw) as unknown
    if (Array.isArray(list)) {
      return new Set(list.filter((item): item is string => typeof item === 'string'))
    }
  } catch {
    // 忽略损坏缓存
  }
  return new Set()
}

/** 校验单条笔迹数据。 */
function isValidStroke(item: unknown): item is InkStroke {
  if (!item || typeof item !== 'object') return false
  const s = item as InkStroke
  if (s.t !== 'pen' && s.t !== 'highlighter' && s.t !== 'eraser') return false
  if (typeof s.c !== 'string' || typeof s.w !== 'number' || !Number.isFinite(s.w)) return false
  if (!Array.isArray(s.p) || s.p.length < 2 || s.p.length % 2 !== 0) return false
  return true
}

/** 读取某道题的材料涂画笔迹。 */
export function loadInk(questionId: string): InkStroke[] {
  try {
    const raw = window.localStorage.getItem(`${INK_PREFIX}${questionId}`)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isValidStroke).slice(-MAX_STROKES_PER_QUESTION)
  } catch {
    return []
  }
}

/** 写入某道题的材料涂画笔迹。 */
export function saveInk(questionId: string, strokes: InkStroke[]): boolean {
  try {
    if (!strokes.length) {
      window.localStorage.removeItem(`${INK_PREFIX}${questionId}`)
      return true
    }
    const trimmed = strokes.slice(-MAX_STROKES_PER_QUESTION)
    window.localStorage.setItem(`${INK_PREFIX}${questionId}`, JSON.stringify(trimmed))
    return true
  } catch {
    return false
  }
}

/** 读取上次浏览的题型与题号。 */
export function loadSession(): { category: CdCategory; questionId?: string } {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) return { category: 'bianxi' }
    const data = JSON.parse(raw) as { category?: string; questionId?: string }
    const cat: CdCategory =
      data.category === 'case' || data.category === 'plan' || data.category === 'bianxi'
        ? data.category
        : 'bianxi'
    return { category: cat, questionId: typeof data.questionId === 'string' ? data.questionId : undefined }
  } catch {
    return { category: 'bianxi' }
  }
}

/** 记录当前浏览的题型与题号。 */
export function saveSession(category: CdCategory, questionId?: string): void {
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify({ category, questionId }))
  } catch {
    // 忽略
  }
}
