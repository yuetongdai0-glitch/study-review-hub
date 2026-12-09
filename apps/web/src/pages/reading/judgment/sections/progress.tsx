import type { ReactElement } from 'react'
import { Card } from '@/components/content'
import { useJudgmentProgress } from '../hooks/useJudgmentProgress'

/**
 * 我的学习进度
 *
 * @returns 该节正文。
 */
export default function S9(): ReactElement {
  const { items, checked, doneCount, totalCount, percent, toggle, reset } = useJudgmentProgress()

  return (
    <>
      <div className="sec-desc">学完一节勾一项，进度自动保存在本机浏览器，刷新不丢失。</div>
      <Card>
        <h3><span className="dot" style={{ background: '#1e8449' }}></span>分块掌握清单</h3>
        <div className="prog-head">
          <span>已完成 <b>{doneCount}</b> / {totalCount} 项（<b>{percent}%</b>）</span>
          {doneCount > 0 ? (
            <button type="button" className="prog-reset" onClick={reset}>重置进度</button>
          ) : null}
        </div>
        <div className="prog-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div className="prog-fill" style={{ width: `${percent}%` }} />
        </div>
        {items.map((item) => (
          <div key={item.id}>
            <label className="chk">
              <input
                type="checkbox"
                checked={Boolean(checked[item.id])}
                onChange={() => toggle(item.id)}
              />
              <span><span className="pill pill-freq">{item.stage}</span>{item.label}</span>
            </label>
          </div>
        ))}
      </Card>
    </>
  )
}
