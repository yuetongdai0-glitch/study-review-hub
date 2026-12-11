import {
  ArrowLeft,
  Eye,
  ListTree,
  Moon,
  Search,
  Settings,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { findModuleByPath } from '@/router/routeRegistry'
import { groupTitles } from '@/router/types'
import { useAppStore } from '@/store/appStore'
import { useSectionStore } from '@/store/sectionStore'
import { useResolvedTheme } from '@/hooks/useResolvedTheme'
import { useUpdate } from '@/hooks/useUpdate'
import type { NavSection } from '@/types/content'

/**
 * 侧栏底部工具栏：与首页左侧栏保持完全一致的产品级 Dock（护眼 / 深浅色 / 设置）。
 */
function SidebarDock() {
  const setSettingsOpen = useAppStore((state) => state.setSettingsOpen)
  const eyeCare = useAppStore((state) => state.eyeCare)
  const setEyeCare = useAppStore((state) => state.setEyeCare)
  const setThemeMode = useAppStore((state) => state.setThemeMode)
  const resolved = useResolvedTheme()
  const { pendingBuild, nativeAvailable } = useUpdate()
  const hasUpdate = Boolean(pendingBuild) || nativeAvailable

  return (
    <div className="sb-dock">
      <button
        type="button"
        className={eyeCare ? 'sb-dock-icon is-active' : 'sb-dock-icon'}
        onClick={() => setEyeCare(!eyeCare)}
        title={eyeCare ? '关闭护眼模式' : '开启护眼模式'}
        aria-label={eyeCare ? '关闭护眼模式' : '开启护眼模式'}
      >
        <Eye size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="sb-dock-icon"
        onClick={() => setThemeMode(resolved === 'dark' ? 'light' : 'dark')}
        title={resolved === 'dark' ? '切换到浅色' : '切换到深色'}
        aria-label={resolved === 'dark' ? '切换到浅色' : '切换到深色'}
      >
        {resolved === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
      </button>
      <button
        type="button"
        className="sb-dock-settings"
        onClick={() => setSettingsOpen(true)}
        data-pending={hasUpdate ? 'true' : 'false'}
      >
        <Settings size={15} aria-hidden="true" />
        <span>设置</span>
        {hasUpdate ? <span className="sb-dock-dot" aria-hidden="true" /> : null}
      </button>
    </div>
  )
}

/**
 * 当前模块的知识点目录侧栏 + 移动端顶部 App Bar。
 *
 * @returns 移动端吸顶导航栏 + PC 端固定目录侧栏 / 移动端抽屉。
 */
export default function AppSidebar() {
  const location = useLocation()
  const current = findModuleByPath(location.pathname)
  const sections = useSectionStore((state) => state.sections)
  const menuOpen = useAppStore((state) => state.sidebarOpen)
  const setMenuOpen = useAppStore((state) => state.setSidebarOpen)
  const setSettingsOpen = useAppStore((state) => state.setSettingsOpen)
  const [keyword, setKeyword] = useState('')
  const [activeAnchor, setActiveAnchor] = useState('')

  const visibleSections = useMemo<NavSection[]>(() => {
    const query = keyword.trim().toLowerCase()
    if (!query) return sections
    return sections.filter((item) => item.title.toLowerCase().includes(query))
  }, [keyword, sections])

  /* 切换模块时清空搜索词 */
  useEffect(() => {
    setKeyword('')
  }, [location.pathname])

  /* 滚动高亮：取视口内最靠上的章节。 */
  useEffect(() => {
    if (sections.length === 0) return
    const onScroll = () => {
      let found = ''
      for (const section of sections) {
        const node = document.getElementById(section.id)
        if (!node) continue
        if (node.getBoundingClientRect().top <= 130) found = section.id
      }
      setActiveAnchor(found || sections[0]?.id || '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  const groupLabel = current ? groupTitles[current.group] : ''

  return (
    <>
      {/* 移动端顶部原生感 App Bar（<= 900px 显示）：左目录 · 中绝对居中标题 · 右设置 */}
      <header className="sb-mobile-bar" aria-label="模块导航栏">
        <div className="sb-mobile-left">
          <button
            type="button"
            className="sb-mobile-btn sb-mobile-toc"
            id="menuBtn"
            aria-label="打开知识点目录"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <ListTree size={16} aria-hidden="true" />
            <span>目录</span>
          </button>
        </div>

        <div className="sb-mobile-title">{current?.title ?? '备考复习'}</div>

        <div className="sb-mobile-right">
          <button
            type="button"
            className="sb-mobile-btn"
            aria-label="打开设置"
            onClick={() => setSettingsOpen(true)}
          >
            <Settings size={17} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mask" id="mask" onClick={() => setMenuOpen(false)} aria-hidden="true" />

      <aside className="sidebar" id="sidebar" aria-label="知识点目录">
        <div className="sb-top">
          <div className="sb-top-row">
            <Link to="/" className="sb-back" onClick={() => setMenuOpen(false)}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>返回首页</span>
            </Link>
            {groupLabel ? <span className="sb-group-pill">{groupLabel}</span> : null}
            <button
              type="button"
              className="sb-drawer-close"
              aria-label="关闭目录"
              onClick={() => setMenuOpen(false)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="sb-brand">
            <div className="t">{current?.title ?? '备考复习'}</div>
            <div className="s">
              <span>{sections.length > 0 ? `共 ${sections.length} 节` : '笔记与速查'}</span>
            </div>
          </div>

          <div className="sb-search">
            <Search size={14} className="sb-search-icon" aria-hidden="true" />
            <input
              type="text"
              id="navSearch"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="筛选本页章节…"
              aria-label="筛选本页章节"
            />
            {keyword ? (
              <button
                type="button"
                className="sb-search-clear"
                aria-label="清空搜索"
                onClick={() => setKeyword('')}
              >
                <X size={13} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <nav className="nav-group" aria-label="本页章节目录">
          <div className="g-title">本页目录</div>
          {visibleSections.map((section, index) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={activeAnchor === section.id ? 'nav-link active' : 'nav-link'}
              data-kw={section.title}
              onClick={() => setMenuOpen(false)}
            >
              <span className="no">{String(index + 1).padStart(2, '0')}</span>
              <span className="nav-link-text">{section.title}</span>
            </a>
          ))}
          {visibleSections.length === 0 ? (
            <div className="sb-empty">{keyword ? '没有匹配的章节' : '本页暂无目录'}</div>
          ) : null}
        </nav>

        <SidebarDock />
      </aside>
    </>
  )
}
