import type { ReactElement } from 'react'
import S5Plane from './s5Plane'
import S5Triangle from './s5Triangle'
import S5Solid from './s5Solid'
import S5Special from './s5Special'

/**
 * 五、几何问题
 *
 * @returns 该节正文（按平面/立体/圆 → 三角形/相似 → 图形变形/立体切割 → 几何最值/构造四阶组装）。
 */
export default function S7(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        几何问题高频且套路固定：公式熟记直接套，复杂图形善用“割补、比例、建系”三大化简手段。
      </div>

      <div className="stage-bar">
        <span className="stage-no">第一阶</span>
        <span>周长面积 · 立体体积 · 圆</span>
        <span className="stage-sub">1–4 块：高频公式与圆的切线/垂径定理</span>
      </div>
      <S5Plane />

      <div className="stage-bar">
        <span className="stage-no">第二阶</span>
        <span>直角三角形 · 三角函数 · 相似与共高</span>
        <span className="stage-sub">5–9 块：勾股数、30°/45°、tan 测高与对角线传比</span>
      </div>
      <S5Triangle />

      <div className="stage-bar">
        <span className="stage-no">第三阶</span>
        <span>正多边形 · 蝴蝶定理 · 立体涂色与放缩</span>
        <span className="stage-sub">10–14 块：梯形/凸四边形面积与 N/N²/N³ 放缩</span>
      </div>
      <S5Solid />

      <div className="stage-bar">
        <span className="stage-no">第四阶</span>
        <span>几何最值 · 最短路径 · 拼摆构造</span>
        <span className="stage-sub">15–19 块：镜像翻折、覆盖/裁剪与表面展开最短</span>
      </div>
      <S5Special />
    </>
  )
}
