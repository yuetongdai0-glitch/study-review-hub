import { Input } from 'antd'
import { Check, ChevronRight, ChevronsDownUp, ChevronsUpDown, Copy, Search } from 'lucide-react'
import { type ReactNode, useRef } from 'react'
import { accentTokens } from '@/theme/tokens'
import { useVocabLookup } from './useVocabLookup'
import './module.css'

/**
 * 高亮命中关键词的片段。
 *
 * @param text 原文。
 * @param keyword 关键词。
 * @returns 带 `<mark>` 的节点数组。
 */
function highlight(text: string, keyword: string): ReactNode {
  const query = keyword.trim()
  if (!query) return text
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'))
  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? <mark key={`${part}-${index}`}>{part}</mark> : part,
  )
}

/**
 * 渲染说明中的轻量加粗片段（把 `<b>...</b>` 转为语义化 `<strong>`，避免原样输出 HTML 标签）。
 *
 * @param text 原始说明文本。
 * @param keyword 搜索关键词。
 * @returns 安全渲染的 React 节点。
 */
function renderRichNote(text: string, keyword: string): ReactNode {
  const parts = text.split(/(<b>.*?<\/b>)/g)
  return parts.map((segment, index) => {
    if (segment.startsWith('<b>') && segment.endsWith('</b>')) {
      const inner = segment.slice(3, -4)
      return <strong key={`b-${index}`}>{highlight(inner, keyword)}</strong>
    }
    return <span key={`t-${index}`}>{highlight(segment, keyword)}</span>
  })
}

/**
 * 规范词速查页。
 *
 * @returns 搜索 + 题型横向筛选 + 折叠分组 + 点击复制。
 * @remarks 逻辑全部托管于 {@link useVocabLookup}，本组件只承载 UI 渲染。
 */
export default function VocabPage() {
  const {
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
  } = useVocabLookup()

  const filterScrollRef = useRef<HTMLDivElement | null>(null)
  const accent = meta ? accentTokens[meta.accent] : accentTokens.teal

  const selectFilter = (value: string, target: HTMLButtonElement) => {
    setFilter(value)
    target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  return (
    <div
      className="app-content vocab-page"
      style={{
        ['--accent' as string]: accent.color,
        ['--accent-soft' as string]: accent.soft,
        ['--accent-ink' as string]: accent.ink,
      }}
    >
      <header className="vocab-header">
        <div>
          <p className="vocab-header-eyebrow">QUICK REFERENCE</p>
          <h1 className="vocab-header-title">{meta?.title ?? '综应A 规范词速查'}</h1>
          <p className="vocab-header-sub">
            先按题型筛选，再搜关键词；点击词条或示例句即可复制 · 共 {groups.length} 组 · 命中 {total} 条
          </p>
        </div>
        {!searching && visible.length > 0 ? (
          <button
            type="button"
            className="vocab-collapse-btn"
            onClick={toggleAllGroups}
            aria-label={allCollapsed ? '展开全部分组' : '收起全部分组'}
          >
            {allCollapsed ? <ChevronsUpDown size={14} aria-hidden="true" /> : <ChevronsDownUp size={14} aria-hidden="true" />}
            {allCollapsed ? '展开全部' : '收起全部'}
          </button>
        ) : null}
      </header>

      <div ref={sentinelRef} className="vocab-sentinel" aria-hidden="true" />

      <div className="vocab-toolbar" data-stuck={isStuck ? 'true' : 'false'}>
        <div className="vocab-toolbar-inner">
          <Input
            allowClear
            size="middle"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            prefix={<Search size={15} className="text-ink-3" />}
            placeholder="搜索：宣传 / 监管 / 队伍 / 应急…"
            aria-label="搜索规范词或适用场景"
          />

          <div
            ref={filterScrollRef}
            className="vocab-filter-scroll"
            role="tablist"
            aria-label="按题型筛选规范词"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={filter === 'all' ? 'vocab-filter-pill is-active' : 'vocab-filter-pill'}
              onClick={(event) => selectFilter('all', event.currentTarget)}
            >
              全部
            </button>
            {groups.map((group) => {
              const label = group.title.replace(/^[一二三四五六七]、/, '').split('·')[0].slice(0, 6)
              const active = filter === group.id
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? 'vocab-filter-pill is-active' : 'vocab-filter-pill'}
                  onClick={(event) => selectFilter(group.id, event.currentTarget)}
                >
                  <span className="vocab-filter-dot" style={{ background: group.color }} aria-hidden="true" />
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="vocab-empty">没有找到匹配的词条，换个关键词试试</p>
      ) : null}

      <div className="vocab-group-list">
        {visible.map(({ group, items, suffixes, tags, count }) => {
          const open = searching || !closed[group.id]
          return (
            <section
              key={group.id}
              id={`g-${group.id}`}
              className="vocab-group-card"
              style={{ ['--c' as string]: group.color }}
            >
              <button
                type="button"
                className="vocab-group-head"
                aria-expanded={open}
                onClick={() => toggleGroup(group.id)}
              >
                <span className="vocab-group-bar" style={{ background: group.color }} aria-hidden="true" />
                <span className="vocab-group-meta">
                  <b className="vocab-group-title">{group.title}</b>
                  <span className="vocab-group-sub">{group.sub}</span>
                </span>
                <span className="vocab-group-count">{count}</span>
                <ChevronRight
                  size={15}
                  className="shrink-0 text-ink-3 transition-transform"
                  style={{ transform: open ? 'rotate(90deg)' : undefined }}
                  aria-hidden="true"
                />
              </button>

              {open ? (
                <div className="vocab-group-body">
                  {group.kind === 'suffix' ? (
                    <div className="vocab-suffix-list">
                      {suffixes.map((item) => {
                        const rowId = `suffix-${group.id}-${item.k}`
                        const copied = copiedId === rowId
                        return (
                          <button
                            key={item.k}
                            type="button"
                            className={copied ? 'vocab-suffix-row is-copied' : 'vocab-suffix-row'}
                            onClick={() => handleCopy(rowId, `${item.k}（${item.v}）`, item.k)}
                            title="点击复制该状态词"
                          >
                            <span className="vocab-suffix-key">{highlight(item.k, keyword)}</span>
                            <span className="vocab-suffix-val">{highlight(item.v, keyword)}</span>
                            <span className={copied ? 'vocab-copy-btn is-copied' : 'vocab-copy-btn'}>
                              {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                              {copied ? '已复制' : '复制'}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  ) : null}

                  {group.kind === 'tag' ? (
                    <div className="vocab-tag-wrap">
                      {tags.map((tag) => {
                        const tagId = `tag-${group.id}-${tag[0]}`
                        const copied = copiedId === tagId
                        return (
                          <button
                            key={tag[0]}
                            type="button"
                            className={copied ? 'vocab-tag-btn is-copied' : 'vocab-tag-btn'}
                            onClick={() => handleCopy(tagId, tag[1], tag[0])}
                            title={`点击复制：${tag[1]}`}
                          >
                            <span>
                              <b className="vocab-tag-name">{highlight(tag[0], keyword)}</b>：
                              {highlight(tag[1], keyword)}
                            </span>
                            <span className={copied ? 'vocab-copy-btn is-copied' : 'vocab-copy-btn'}>
                              {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                              {copied ? '已复制' : '复制'}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  ) : null}

                  {group.kind === 'entry' ? (
                    <div>
                      {items.map((item) => {
                        const titleId = `title-${group.id}-${item.t}`
                        const egId = `eg-${group.id}-${item.t}`
                        const titleCopied = copiedId === titleId
                        const egCopied = copiedId === egId
                        return (
                          <article key={item.t} className="vocab-entry">
                            <div className="vocab-entry-top">
                              <h3 className="vocab-entry-title">{highlight(item.t, keyword)}</h3>
                              <button
                                type="button"
                                className={titleCopied ? 'vocab-copy-btn is-copied' : 'vocab-copy-btn'}
                                onClick={() => handleCopy(titleId, `${item.t}。${item.eg}`, item.t)}
                                aria-label={`复制「${item.t}」及规范表述`}
                              >
                                {titleCopied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                                {titleCopied ? '已复制' : '复制整条'}
                              </button>
                            </div>
                            <p className="vocab-entry-use">
                              <span className="vocab-entry-use-label">适用：</span>
                              {highlight(item.use, keyword)}
                            </p>
                            <button
                              type="button"
                              className={egCopied ? 'vocab-entry-eg is-copied' : 'vocab-entry-eg'}
                              style={{ borderLeftColor: group.color }}
                              onClick={() => handleCopy(egId, item.eg, '规范句式')}
                              title="点击仅复制例句"
                            >
                              {highlight(item.eg, keyword)}
                            </button>
                          </article>
                        )
                      })}
                    </div>
                  ) : null}

                  {group.note ? (
                    <p className="vocab-note">{renderRichNote(group.note, keyword)}</p>
                  ) : null}
                </div>
              ) : null}
            </section>
          )
        })}
      </div>
    </div>
  )
}
