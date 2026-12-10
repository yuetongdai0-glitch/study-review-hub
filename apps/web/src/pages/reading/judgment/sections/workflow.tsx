import type { ReactElement } from 'react'
import { Card } from '@/components/content'

/**
 * 考场做题流程
 *
 * @returns 该节正文。
 */
export default function S7(): ReactElement {
  return (
    <>
      <Card>
        <h3><span className="dot" style={{ background: '#b7791f' }}></span>判断推理考场顺序与时间红线</h3>
        <div className="flow">
          <div className="node q"><b>1. 图形推理</b><small>热身进状态<br />≤50秒/题 · 30秒无思路先蒙</small></div>
          <div className="arrow">→</div>
          <div className="node s"><b>2. 定义判断</b><small>稳拿基础分<br />≤60秒/题 · 划关键词</small></div>
          <div className="arrow">→</div>
          <div className="node s"><b>3. 类比推理</b><small>抢时间板块<br />≤40秒/题 · 先横后纵</small></div>
          <div className="arrow">→</div>
          <div className="node s"><b>4. 逻辑判断</b><small>最耗脑放最后<br />必然性：翻译套规则<br />可能性：理结构预设</small></div>
        </div>
        <div className="steps">
          <div className="step"><div className="no">1</div><div className="bd"><b>先热身后攻坚：</b>图推看图形切换快，适合开局进状态；逻辑判断阅读与推演负荷高，放最后集中攻坚。</div></div>
          <div className="step"><div className="no">2</div><div className="bd"><b>一拖N 严格限时：</b>一拖二限时 2–3 分钟（力争全拿）；一拖五限时 5–7 分钟（保 4 争 5）——超时直接用蒙猜技巧收尾，绝不拖垮整卷。</div></div>
          <div className="step"><div className="no">3</div><div className="bd"><b>固定流程成反射：</b>必然性一律“辨型→翻译→套规则”，可能性一律“辨问法→标结论→预设→比选项”，不在考场临时回想考点。</div></div>
          <div className="step"><div className="no">4</div><div className="bd"><b>卡壳止损原则：</b>单题超预算先蒙并做标记，全卷做完再回看；没有确凿新证据，不轻易改掉第一直觉答案。</div></div>
        </div>
      </Card>
    </>
  )
}
