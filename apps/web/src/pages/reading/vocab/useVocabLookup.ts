import { App } from 'antd'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { findModuleByPath } from '@/router/routeRegistry'
import { useSectionStore } from '@/store/sectionStore'
import type { NavSection } from '@/types/content'
import rawGroups from './vocabData.json'

/** 词条（entry 型）。 */
export type EntryItem = { t: string; use: string; eg: string }

/** 状态词（suffix 型）。 */
export type SuffixItem = { k: string; v: string }

/** 万能句（tag 型，三元组：类别、内容、色调）。 */
export type TagItem = [string, string, string?]

/** 分组数据结构。 */
export type Group = {
  id: string
  color: string
  title: string
  sub: string
  kind: 'entry' | 'suffix' | 'tag'
  items?: EntryItem[]
  head?: string[]
  tags?: TagItem[]
  note?: string
}

/** 过滤后的分组视图数据。 */
export type VisibleGroup = {
  group: Group
  items: EntryItem[]
  suffixes: SuffixItem[]
  tags: TagItem[]
  count: number
}

const groups = rawGroups as Group[]

/**
 * 兜底剪贴板复制函数（兼容非 HTTPS 与嵌入式 WebView）。
 *
 * @param text 待复制的文本。
 * @returns 是否复制成功。
 */
async function writeClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // 回退到 execCommand
    }
  }
  if (typeof document === 'undefined') return false
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  textarea.style.pointerEvents = 'none'
  document.body.appendChild(textarea)
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(textarea)
  return ok
}

/**
 * 规范词速查页面的交互逻辑 Hook（搜索、筛选、折叠、滚动吸顶、点击复制）。
 *
 * @returns 页面状态与操作句柄。
 */
export function useVocabLookup() {
  const { message } = App.useApp()
  const meta = findModuleByPath('/vocab')
  const register = useSectionStore((state) => state.register)
  const clear = useSectionStore((state) => state.clear)

  const [keyword, setKeyword] = useState('')
  const [filter, setFilter] = useState('all')
  const [closed, setClosed] = useState<Record<string, boolean>>({})
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [isStuck, setIsStuck] = useState(false)

  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  const navSections = useMemo<NavSection[]>(
    () => groups.map((group) => ({ id: `g-${group.id}`, title: group.title })),
    [],
  )

  useEffect(() => {
    register('/vocab', navSections)
    return () => clear('/vocab')
  }, [navSections, register, clear])

  /* 监听吸顶哨兵：在移动端吸顶时自动为左上角汉堡按钮留出左间距 */
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setIsStuck(!entry.isIntersecting)
      },
      { threshold: 0 },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const searching = keyword.trim().length > 0

  const visible = useMemo<VisibleGroup[]>(() => {
    const query = keyword.trim().toLowerCase()
    return groups
      .filter((group) => filter === 'all' || group.id === filter)
      .map((group) => {
        const hit = (values: Array<string | undefined>) =>
          !query || values.some((value) => (value ?? '').toLowerCase().includes(query))

        if (group.kind === 'suffix') {
          const suffixes = (group.items as unknown as SuffixItem[]).filter((item) => hit([item.k, item.v]))
          return { group, items: [], suffixes, tags: [], count: suffixes.length }
        }
        if (group.kind === 'tag') {
          const tags = (group.tags ?? []).filter((item) => hit([item[0], item[1]]))
          return { group, items: [], suffixes: [], tags, count: tags.length }
        }
        const items = (group.items ?? []).filter((item) => hit([item.t, item.use, item.eg]))
        return { group, items, suffixes: [], tags: [], count: items.length }
      })
      .filter((entry) => !query || entry.count > 0)
  }, [filter, keyword])

  const total = visible.reduce((sum, entry) => sum + entry.count, 0)

  const toggleGroup = useCallback((groupId: string) => {
    setClosed((prev) => ({ ...prev, [groupId]: !prev[groupId] }))
  }, [])

  const allCollapsed = useMemo(
    () => !searching && visible.length > 0 && visible.every(({ group }) => Boolean(closed[group.id])),
    [closed, searching, visible],
  )

  const toggleAllGroups = useCallback(() => {
    if (allCollapsed) {
      setClosed({})
      return
    }
    const next: Record<string, boolean> = {}
    for (const { group } of visible) next[group.id] = true
    setClosed(next)
  }, [allCollapsed, visible])

  const handleCopy = useCallback(
    async (id: string, text: string, label?: string) => {
      const ok = await writeClipboard(text)
      if (!ok) {
        message.warning('当前环境不支持自动复制，请长按手动选择复制')
        return
      }
      setCopiedId(id)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1600)
      message.success({
        content: label ? `已复制「${label}」` : '已复制到剪贴板',
        duration: 1.5,
      })
    },
    [message],
  )

  return {
    meta,
    groups,
    keyword,
    setKeyword,
    filter,
    setFilter,
    closed,
    searching,
    visible,
    total,
    copiedId,
    isStuck,
    sentinelRef,
    allCollapsed,
    toggleGroup,
    toggleAllGroups,
    handleCopy,
  }
}
