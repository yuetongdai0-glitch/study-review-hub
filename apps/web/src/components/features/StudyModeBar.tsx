import type { ReactElement } from 'react'
import type { ReadingStudyMode } from '@/hooks/useReadingStudyMode'

/**
 * 全站通用的极简分段胶囊「学习模式 / 自测模式」切换栏。
 *
 * @remarks 置于 ModuleHero 下方，配色自动跟随当前模块 --accent 变量，不遮挡左上角菜单按钮。
 */
export default function StudyModeBar({
  mode,
  onChange,
}: {
  mode: ReadingStudyMode
  onChange: (next: ReadingStudyMode) => void
}): ReactElement {
  return (
    <div className="study-toolbar" role="region" aria-label="例题解析显示模式">
      <div className="study-toolbar-label">
        <span className="study-toolbar-title">例题解析</span>
        <span className="study-toolbar-sub">
          {mode === 'quiz' ? '已遮罩，点击单题解析可翻开' : '已全部展开，切到自测可先做后看'}
        </span>
      </div>
      <div className="study-seg" role="group" aria-label="切换学习或自测模式">
        <button
          type="button"
          className={mode === 'study' ? 'study-seg-btn is-active' : 'study-seg-btn'}
          aria-pressed={mode === 'study'}
          onClick={() => onChange('study')}
        >
          学习模式
        </button>
        <button
          type="button"
          className={mode === 'quiz' ? 'study-seg-btn is-active' : 'study-seg-btn'}
          aria-pressed={mode === 'quiz'}
          onClick={() => onChange('quiz')}
        >
          自测模式
        </button>
      </div>
    </div>
  )
}
