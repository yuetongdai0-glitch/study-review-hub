import {
  BarChart3,
  BookMarked,
  BookOpenCheck,
  BookmarkCheck,
  Calculator,
  ChevronRight,
  Eye,
  FileSpreadsheet,
  FileText,
  GitBranch,
  GraduationCap,
  Home,
  Landmark,
  Languages,
  LayoutGrid,
  Link2,
  ListChecks,
  MessageSquareText,
  Monitor,
  Moon,
  Newspaper,
  PenTool,
  Search,
  Settings,
  Shapes,
  Sparkles,
  Sun,
  Trophy,
  User,
  Wrench,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { R, R_TOOL } from '@/router/routePaths'
import { allModules, moduleMetas } from '@/router/routeRegistry'
import type { ModuleMeta, RouteGroup } from '@/router/types'
import { useAppStore } from '@/store/appStore'
import type { ThemePreference } from '@/theme/tokens'

type PrimaryTab = 'home' | 'practice' | 'workspace' | 'mine'

const SUBJECT_GROUPS: Array<{
  key: Exclude<RouteGroup, 'tools'>
  title: string
  shortTitle: string
  icon: LucideIcon
}> = [
  { key: 'quant', title: '职测 · 理科', shortTitle: '职测理科', icon: Shapes },
  { key: 'reasoning', title: '职测 · 文科', shortTitle: '职测文科', icon: MessageSquareText },
  { key: 'essay', title: '综应专题', shortTitle: '综应', icon: GraduationCap },
  { key: 'common', title: '政治与时政', shortTitle: '政治时政', icon: Landmark },
]

const MODULE_VISUALS: Record<string, { icon: LucideIcon; tone: string }> = {
  'graphic-reasoning': { icon: Shapes, tone: 'tone-blue' },
  quantitative: { icon: Calculator, tone: 'tone-indigo' },
  'data-analysis': { icon: BarChart3, tone: 'tone-amber' },
  verbal: { icon: MessageSquareText, tone: 'tone-orange' },
  'verbal-guo': { icon: BookMarked, tone: 'tone-blue' },
  judgment: { icon: GitBranch, tone: 'tone-teal' },
  analogy: { icon: Link2, tone: 'tone-green' },
  words: { icon: Languages, tone: 'tone-amber' },
  'comprehensive-a': { icon: FileText, tone: 'tone-blue' },
  'comprehensive-d': { icon: GraduationCap, tone: 'tone-violet' },
  vocab: { icon: BookmarkCheck, tone: 'tone-teal' },
  politics: { icon: Landmark, tone: 'tone-rose' },
  'current-affairs': { icon: Newspaper, tone: 'tone-orange' },
  scratchpad: { icon: PenTool, tone: 'tone-teal' },
  'cd-challenge': { icon: Trophy, tone: 'tone-violet' },
  'exam-grid': { icon: FileSpreadsheet, tone: 'tone-blue' },
  'choice-quiz': { icon: ListChecks, tone: 'tone-indigo' },
}

function getVisual(name: string): { icon: LucideIcon; tone: string } {
  return MODULE_VISUALS[name] ?? { icon: BookOpenCheck, tone: 'tone-blue' }
}

/** 笔记行/卡片：PC 呈现产品级圆角卡片，移动端呈现原生列表项。 */
function NoteCard({ module }: { module: ModuleMeta }) {
  const { icon: Icon, tone } = getVisual(module.name)

  return (
    <Link to={module.path} className={`hub-note-card ${tone}`}>
      <span className="hub-icon-box" aria-hidden="true">
        <Icon size={19} strokeWidth={2} />
      </span>
      <span className="hub-note-body">
        <span className="hub-note-head">
          <strong className="hub-note-title">{module.title}</strong>
        </span>
        <span className="hub-note-desc">{module.description}</span>
      </span>
      <ChevronRight className="hub-note-chevron" size={16} aria-hidden="true" />
    </Link>
  )
}

/** 刷题中心视图（PC 侧栏切换 & 移动端底部「刷题」Tab 共用）。 */
function PracticeView() {
  return (
    <div className="hub-pane">
      <div className="hub-pane-head">
        <h2>刷题中心</h2>
        <span>专项闯关与考场模拟</span>
      </div>

      <Link to={R_TOOL.cdChallenge} className="hub-hero-banner hub-hero-violet">
        <div className="hub-hero-icon">
          <Trophy size={24} strokeWidth={2} />
        </div>
        <div className="hub-hero-content">
          <div className="hub-hero-title-row">
            <strong>综应D 闯关</strong>
            <span className="hub-hero-badge">199 题</span>
          </div>
          <p>辨析 50 · 案例分析 99 · 教育方案 50 · 双栏涂画批注 + 方格纸按题缓存</p>
        </div>
        <span className="hub-hero-cta">
          开始闯关 <ChevronRight size={15} />
        </span>
      </Link>

      <div className="hub-section-label">配套刷题工具</div>
      <div className="hub-tool-grid">
        <Link to={R_TOOL.choiceQuiz} className="hub-note-card tone-indigo">
          <span className="hub-icon-box">
            <ListChecks size={19} strokeWidth={2} />
          </span>
          <span className="hub-note-body">
            <span className="hub-note-head">
              <strong className="hub-note-title">选择题答题卡</strong>
            </span>
            <span className="hub-note-desc">刷职测套题记录选项、自动统计正确率与用时，支持错题标记回看</span>
          </span>
          <ChevronRight className="hub-note-chevron" size={16} />
        </Link>

        <Link to={R_TOOL.examGrid} className="hub-note-card tone-blue">
          <span className="hub-icon-box">
            <FileSpreadsheet size={19} strokeWidth={2} />
          </span>
          <span className="hub-note-body">
            <span className="hub-note-head">
              <strong className="hub-note-title">模拟考试答题纸</strong>
            </span>
            <span className="hub-note-desc">按真实考场字数格排版的作文与简答练习纸，支持自动保存与导出</span>
          </span>
          <ChevronRight className="hub-note-chevron" size={16} />
        </Link>
      </div>
    </div>
  )
}

/** 工作台视图（PC 侧栏切换 & 移动端底部「工作台」Tab 共用）。 */
function WorkspaceView() {
  return (
    <div className="hub-pane">
      <div className="hub-pane-head">
        <h2>学习工作台</h2>
        <span>白板草稿 · 格纸作答 · 规范表达速查</span>
      </div>

      <Link to={R_TOOL.scratchpad} className="hub-hero-banner hub-hero-teal">
        <div className="hub-hero-icon">
          <PenTool size={24} strokeWidth={2} />
        </div>
        <div className="hub-hero-content">
          <div className="hub-hero-title-row">
            <strong>草稿工作台</strong>
            <span className="hub-hero-badge">一站式</span>
          </div>
          <p>白板手写与局部擦除 · 粘贴题目截图直接圈画 · 右上角随时呼出答题卡与格纸</p>
        </div>
        <span className="hub-hero-cta">
          打开白板 <ChevronRight size={15} />
        </span>
      </Link>

      <div className="hub-section-label">作答常用速查</div>
      <div className="hub-tool-grid">
        <Link to={R.vocab} className="hub-note-card tone-teal">
          <span className="hub-icon-box">
            <BookmarkCheck size={19} strokeWidth={2} />
          </span>
          <span className="hub-note-body">
            <span className="hub-note-head">
              <strong className="hub-note-title">综应A 规范词速查</strong>
            </span>
            <span className="hub-note-desc">作答时随时检索规范表达，按问题、对策、意义等六大类归集</span>
          </span>
          <ChevronRight className="hub-note-chevron" size={16} />
        </Link>

        <Link to={R.words} className="hub-note-card tone-amber">
          <span className="hub-icon-box">
            <Languages size={19} strokeWidth={2} />
          </span>
          <span className="hub-note-body">
            <span className="hub-note-head">
              <strong className="hub-note-title">词语积累</strong>
            </span>
            <span className="hub-note-desc">高频成语、易混实词辨析与望文生义速查表</span>
          </span>
          <ChevronRight className="hub-note-chevron" size={16} />
        </Link>

        <Link to={R_TOOL.examGrid} className="hub-note-card tone-blue">
          <span className="hub-icon-box">
            <FileSpreadsheet size={19} strokeWidth={2} />
          </span>
          <span className="hub-note-body">
            <span className="hub-note-head">
              <strong className="hub-note-title">模拟考试答题纸</strong>
            </span>
            <span className="hub-note-desc">独立全屏方格纸，适合整篇模拟作答与导出</span>
          </span>
          <ChevronRight className="hub-note-chevron" size={16} />
        </Link>
      </div>
    </div>
  )
}

/** 移动端「我的」Tab：外观主题、护眼开关、数据概览与完整设置入口。 */
function MineView() {
  const themeMode = useAppStore((s) => s.themeMode)
  const setThemeMode = useAppStore((s) => s.setThemeMode)
  const eyeCare = useAppStore((s) => s.eyeCare)
  const setEyeCare = useAppStore((s) => s.setEyeCare)
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen)

  const themeOptions: Array<{ value: ThemePreference; label: string; icon: LucideIcon }> = [
    { value: 'system', label: '跟随系统', icon: Monitor },
    { value: 'light', label: '浅色', icon: Sun },
    { value: 'dark', label: '深色', icon: Moon },
  ]

  return (
    <div className="hub-pane">
      <div className="hub-mine-profile">
        <div className="hub-mine-avatar">
          <BookOpenCheck size={24} strokeWidth={2} />
        </div>
        <div className="hub-mine-meta">
          <strong>备考知识库</strong>
          <span>{moduleMetas.length} 份系统笔记 · 4 项学习工具 · 支持离线复习</span>
        </div>
      </div>

      <div className="hub-mine-card">
        <div className="hub-mine-row-title">
          <Sparkles size={15} />
          <span>外观主题</span>
        </div>
        <div className="hub-seg-3">
          {themeOptions.map((opt) => {
            const Icon = opt.icon
            const active = themeMode === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                className={`hub-seg-btn${active ? ' is-active' : ''}`}
                onClick={() => setThemeMode(opt.value)}
              >
                <Icon size={15} />
                <span>{opt.label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="hub-switch-row"
          onClick={() => setEyeCare(!eyeCare)}
          aria-pressed={eyeCare}
        >
          <span className="hub-switch-left">
            <Eye size={17} />
            <span>
              <strong>护眼模式</strong>
              <em>柔和暖色纸面，长时间刷题不刺眼</em>
            </span>
          </span>
          <span className={`hub-switch-track${eyeCare ? ' is-on' : ''}`}>
            <span className="hub-switch-thumb" />
          </span>
        </button>
      </div>

      <div className="hub-mine-card">
        <button
          type="button"
          className="hub-mine-action"
          onClick={() => setSettingsOpen(true)}
        >
          <span className="hub-switch-left">
            <Settings size={17} />
            <span>
              <strong>更多设置与缓存管理</strong>
              <em>启动密码、空闲自动锁屏、检查更新与离线缓存</em>
            </span>
          </span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default function HomePage() {
  const [primaryTab, setPrimaryTab] = useState<PrimaryTab>('home')
  const [activeGroup, setActiveGroup] = useState<'all' | Exclude<RouteGroup, 'tools'>>('all')
  const [query, setQuery] = useState('')
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  const themeMode = useAppStore((s) => s.themeMode)
  const setThemeMode = useAppStore((s) => s.setThemeMode)
  const eyeCare = useAppStore((s) => s.eyeCare)
  const setEyeCare = useAppStore((s) => s.setEyeCare)
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen)

  const readingModules = useMemo(
    () => allModules.filter((m) => !m.tool && !m.homeHidden),
    [],
  )

  const trimmedQuery = query.trim().toLowerCase()

  const filteredSections = useMemo(() => {
    const groups = SUBJECT_GROUPS.map((g) => ({
      ...g,
      items: readingModules.filter((m) => {
        if (m.group !== g.key) return false
        if (!trimmedQuery) return true
        return (
          m.title.toLowerCase().includes(trimmedQuery) ||
          m.description.toLowerCase().includes(trimmedQuery) ||
          (m.source ?? '').toLowerCase().includes(trimmedQuery)
        )
      }),
    })).filter((g) => g.items.length > 0)

    if (activeGroup === 'all' || trimmedQuery) return groups
    return groups.filter((g) => g.key === activeGroup)
  }, [activeGroup, readingModules, trimmedQuery])

  const cycleTheme = () => {
    const next: ThemePreference = themeMode === 'dark' ? 'light' : 'dark'
    setThemeMode(next)
  }

  const mobileTitle =
    primaryTab === 'home'
      ? '备考知识库'
      : primaryTab === 'practice'
        ? '刷题中心'
        : primaryTab === 'workspace'
          ? '学习工作台'
          : '我的'

  return (
    <div className="hub-app">
      {/* ==================== PC 左侧产品导航栏 ==================== */}
      <aside className="hub-rail" aria-label="主导航">
        <Link
          to="/"
          className="hub-rail-brand"
          onClick={() => {
            setPrimaryTab('home')
            setActiveGroup('all')
            setQuery('')
          }}
        >
          <span className="hub-brand-icon">
            <BookOpenCheck size={19} strokeWidth={2.2} />
          </span>
          <span className="hub-brand-copy">
            <strong>备考知识库</strong>
            <em>Study Hub</em>
          </span>
        </Link>

        <nav className="hub-rail-nav">
          <div className="hub-rail-section">总览</div>
          <button
            type="button"
            className={`hub-rail-item${primaryTab === 'home' && activeGroup === 'all' ? ' is-active' : ''}`}
            onClick={() => {
              setPrimaryTab('home')
              setActiveGroup('all')
            }}
          >
            <LayoutGrid size={16} />
            <span>全部笔记</span>
            <em>{readingModules.length}</em>
          </button>
          <button
            type="button"
            className={`hub-rail-item${primaryTab === 'practice' ? ' is-active' : ''}`}
            onClick={() => setPrimaryTab('practice')}
          >
            <Trophy size={16} />
            <span>刷题中心</span>
            <em>3</em>
          </button>
          <button
            type="button"
            className={`hub-rail-item${primaryTab === 'workspace' ? ' is-active' : ''}`}
            onClick={() => setPrimaryTab('workspace')}
          >
            <Wrench size={16} />
            <span>工作台</span>
            <em>4</em>
          </button>

          <div className="hub-rail-section">按学科筛选</div>
          {SUBJECT_GROUPS.map((g) => {
            const Icon = g.icon
            const count = readingModules.filter((m) => m.group === g.key).length
            const active = primaryTab === 'home' && activeGroup === g.key
            return (
              <button
                key={g.key}
                type="button"
                className={`hub-rail-item${active ? ' is-active' : ''}`}
                onClick={() => {
                  setPrimaryTab('home')
                  setActiveGroup(g.key)
                }}
              >
                <Icon size={16} />
                <span>{g.title}</span>
                <em>{count}</em>
              </button>
            )
          })}
        </nav>

        <div className="hub-rail-footer">
          <button
            type="button"
            className={`hub-icon-btn${eyeCare ? ' is-active' : ''}`}
            onClick={() => setEyeCare(!eyeCare)}
            title={eyeCare ? '关闭护眼模式' : '开启护眼模式'}
            aria-label="切换护眼模式"
          >
            <Eye size={16} />
          </button>
          <button
            type="button"
            className="hub-icon-btn"
            onClick={cycleTheme}
            title="切换深浅色"
            aria-label="切换深浅色"
          >
            {themeMode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="hub-icon-btn hub-icon-btn-grow"
            onClick={() => setSettingsOpen(true)}
          >
            <Settings size={15} />
            <span>设置</span>
          </button>
        </div>
      </aside>

      {/* ==================== 右侧 / 移动端主内容区 ==================== */}
      <div className="hub-stage">
        {/* 移动端顶部 App Bar */}
        <header className="hub-mobile-bar">
          <div className="hub-mobile-bar-left">
            {primaryTab === 'home' ? (
              <span className="hub-brand-icon hub-brand-icon-sm">
                <BookOpenCheck size={16} strokeWidth={2.2} />
              </span>
            ) : null}
            <h1>{mobileTitle}</h1>
          </div>
          <div className="hub-mobile-bar-actions">
            {primaryTab === 'home' ? (
              <button
                type="button"
                className={`hub-icon-btn${mobileSearchOpen ? ' is-active' : ''}`}
                onClick={() => {
                  setMobileSearchOpen((v) => !v)
                  if (mobileSearchOpen) setQuery('')
                }}
                aria-label="搜索科目"
              >
                {mobileSearchOpen ? <X size={17} /> : <Search size={17} />}
              </button>
            ) : null}
            <button
              type="button"
              className={`hub-icon-btn${eyeCare ? ' is-active' : ''}`}
              onClick={() => setEyeCare(!eyeCare)}
              aria-label="切换护眼模式"
            >
              <Eye size={17} />
            </button>
            <button
              type="button"
              className="hub-icon-btn"
              onClick={cycleTheme}
              aria-label="切换深浅色"
            >
              {themeMode === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        {/* PC 顶部工具条（搜索 + 快捷动作） */}
        <div className={`hub-search-bar${mobileSearchOpen ? ' is-mobile-open' : ''}`}>
          <label className="hub-search-field">
            <Search size={15} className="hub-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                if (primaryTab !== 'home') setPrimaryTab('home')
              }}
              placeholder="搜索科目、考点或讲义（如：图推、资料、判断、综应）"
              aria-label="搜索科目或讲义"
            />
            {query ? (
              <button
                type="button"
                className="hub-search-clear"
                onClick={() => setQuery('')}
                aria-label="清空搜索"
              >
                <X size={14} />
              </button>
            ) : null}
          </label>

          <div className="hub-pc-quick">
            <Link to={R_TOOL.cdChallenge} className="hub-quick-pill hub-quick-violet">
              <Trophy size={14} />
              <span>综应D 闯关</span>
            </Link>
            <Link to={R_TOOL.scratchpad} className="hub-quick-pill hub-quick-teal">
              <PenTool size={14} />
              <span>草稿工作台</span>
            </Link>
          </div>
        </div>

        <main className="hub-canvas" id="subjects">
          {primaryTab === 'home' ? (
            <>
              {/* 顶部双快捷入口：PC 与移动端均直观可见 */}
              {!trimmedQuery && activeGroup === 'all' ? (
                <section className="hub-quick-cards" aria-label="快捷入口">
                  <Link to={R_TOOL.cdChallenge} className="hub-quick-card hub-quick-card-violet">
                    <span className="hub-quick-card-icon">
                      <Trophy size={19} strokeWidth={2.1} />
                    </span>
                    <span className="hub-quick-card-text">
                      <strong>综应D 闯关</strong>
                      <span>辨析 50 · 案例 99 · 方案 50</span>
                    </span>
                    <ChevronRight size={16} className="hub-quick-card-arrow" />
                  </Link>

                  <Link to={R_TOOL.scratchpad} className="hub-quick-card hub-quick-card-teal">
                    <span className="hub-quick-card-icon">
                      <PenTool size={19} strokeWidth={2.1} />
                    </span>
                    <span className="hub-quick-card-text">
                      <strong>草稿工作台</strong>
                      <span>手写白板 · 截图批注 · 格纸</span>
                    </span>
                    <ChevronRight size={16} className="hub-quick-card-arrow" />
                  </Link>
                </section>
              ) : null}

              {/* 移动端学科分段胶囊 */}
              {!trimmedQuery ? (
                <div className="hub-mobile-pills" role="tablist" aria-label="按学科筛选">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeGroup === 'all'}
                    className={`hub-pill${activeGroup === 'all' ? ' is-active' : ''}`}
                    onClick={() => setActiveGroup('all')}
                  >
                    全部
                  </button>
                  {SUBJECT_GROUPS.map((g) => (
                    <button
                      key={g.key}
                      type="button"
                      role="tab"
                      aria-selected={activeGroup === g.key}
                      className={`hub-pill${activeGroup === g.key ? ' is-active' : ''}`}
                      onClick={() => setActiveGroup(g.key)}
                    >
                      {g.shortTitle}
                    </button>
                  ))}
                </div>
              ) : null}

              {filteredSections.length === 0 ? (
                <div className="hub-empty">
                  <Search size={24} />
                  <p>没有找到与“{query}”匹配的科目</p>
                  <button type="button" onClick={() => setQuery('')}>
                    清空搜索
                  </button>
                </div>
              ) : (
                filteredSections.map((section) => {
                  const GroupIcon = section.icon
                  return (
                    <section
                      key={section.key}
                      className="hub-group"
                      aria-labelledby={`group-${section.key}`}
                    >
                      <div className="hub-group-head">
                        <div className="hub-group-title">
                          <GroupIcon size={15} className="hub-group-icon" aria-hidden="true" />
                          <h2 id={`group-${section.key}`}>{section.title}</h2>
                        </div>
                        <span className="hub-group-count">{section.items.length} 份</span>
                      </div>
                      <div className="hub-note-grid">
                        {section.items.map((module) => (
                          <NoteCard key={module.name} module={module} />
                        ))}
                      </div>
                    </section>
                  )
                })
              )}
            </>
          ) : null}

          {primaryTab === 'practice' ? <PracticeView /> : null}
          {primaryTab === 'workspace' ? <WorkspaceView /> : null}
          {primaryTab === 'mine' ? <MineView /> : null}
        </main>
      </div>

      {/* ==================== 移动端原生底部 TabBar ==================== */}
      <nav className="hub-tabbar" aria-label="底部主导航">
        <button
          type="button"
          className={`hub-tabbar-item${primaryTab === 'home' ? ' is-active' : ''}`}
          onClick={() => setPrimaryTab('home')}
        >
          <Home size={20} strokeWidth={primaryTab === 'home' ? 2.3 : 1.9} />
          <span>首页</span>
        </button>
        <button
          type="button"
          className={`hub-tabbar-item${primaryTab === 'practice' ? ' is-active' : ''}`}
          onClick={() => setPrimaryTab('practice')}
        >
          <Trophy size={20} strokeWidth={primaryTab === 'practice' ? 2.3 : 1.9} />
          <span>刷题</span>
        </button>
        <button
          type="button"
          className={`hub-tabbar-item${primaryTab === 'workspace' ? ' is-active' : ''}`}
          onClick={() => setPrimaryTab('workspace')}
        >
          <Wrench size={20} strokeWidth={primaryTab === 'workspace' ? 2.3 : 1.9} />
          <span>工作台</span>
        </button>
        <button
          type="button"
          className={`hub-tabbar-item${primaryTab === 'mine' ? ' is-active' : ''}`}
          onClick={() => setPrimaryTab('mine')}
        >
          <User size={20} strokeWidth={primaryTab === 'mine' ? 2.3 : 1.9} />
          <span>我的</span>
        </button>
      </nav>
    </div>
  )
}
