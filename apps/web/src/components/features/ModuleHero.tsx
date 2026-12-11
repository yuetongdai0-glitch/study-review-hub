import {
  BarChart3,
  BookMarked,
  BookOpen,
  Calculator,
  FileText,
  GitBranch,
  GraduationCap,
  Landmark,
  Link2,
  MessageSquareText,
  Newspaper,
  Shapes,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { groupTitles, type ModuleMeta } from '@/router/types'
import { accentTokens } from '@/theme/tokens'

const MODULE_ICONS: Record<string, LucideIcon> = {
  'graphic-reasoning': Shapes,
  quantitative: Calculator,
  'data-analysis': BarChart3,
  verbal: MessageSquareText,
  'verbal-guo': BookMarked,
  judgment: GitBranch,
  analogy: Link2,
  words: BookMarked,
  'comprehensive-a': FileText,
  'comprehensive-d': GraduationCap,
  vocab: BookOpen,
  politics: Landmark,
  'current-affairs': Newspaper,
}

/**
 * 模块文档页头：摒弃老气通栏渐变大色块，改为与阅读列等宽的现代清爽文档头。
 */
export default function ModuleHero({ meta, sectionCount }: { meta: ModuleMeta; sectionCount: number }) {
  const accent = accentTokens[meta.accent]
  const Icon = MODULE_ICONS[meta.name] ?? BookOpen

  return (
    <header
      className="doc-hero"
      style={{
        ['--hero-accent' as string]: accent.color,
        ['--hero-soft' as string]: accent.soft,
        ['--hero-ink' as string]: accent.ink,
      }}
    >
      <div className="doc-hero-inner">
        <div className="doc-hero-crumb">
          <Link to="/" className="doc-hero-crumb-link">
            备考知识库
          </Link>
          <span className="doc-hero-crumb-sep">/</span>
          <span>{groupTitles[meta.group]}</span>
        </div>

        <div className="doc-hero-main">
          <div className="doc-hero-icon" aria-hidden="true">
            <Icon size={22} strokeWidth={2} />
          </div>
          <div className="doc-hero-text">
            <div className="doc-hero-title-row">
              <h1>{meta.title}</h1>
              <span className="doc-hero-count">{sectionCount} 个章节</span>
            </div>
            <p className="doc-hero-desc">{meta.description}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
