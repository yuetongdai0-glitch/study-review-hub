import type { ReactElement } from 'react'
import { Card } from '@/components/content'

/**
 * 学习地图
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        判断推理共五大题型：本页涵盖<b>必然性推理、可能性推理、定义判断</b>；
        <b>图形推理</b>（<a href="#/graphic-reasoning">前往图推页</a>）与
        <b>类比推理</b>（<a href="#/analogy">前往类比页</a>）已独立成页。
      </div>

      <Card>
        <h3><span className="dot" style={{ background: '#c0392b' }}></span>推荐学习路线（由易到难，环环相扣）</h3>
        <table className="tight">
          <thead>
            <tr>
              <th style={{ width: '96px' }}>学习阶段</th>
              <th>核心内容与前置依赖</th>
              <th style={{ width: '104px' }}>对应章节</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>① 切换思维</b></td>
              <td data-label="核心内容">掌握逻辑两大铁律（严谨性、形式性）与核心词「有些」，摆脱生活直觉干扰</td>
              <td data-label="对应章节">总纲</td>
            </tr>
            <tr>
              <td><b>② 必然性推理</b></td>
              <td data-label="核心内容">四类基础命题（直言/联言/选言/假言）→ 直接找矛盾 → 综合推理 → 真假话 → 三段论 → 朴素逻辑 → 一拖N &amp; 万金油</td>
              <td data-label="对应章节">模块一（1.1–1.11）</td>
            </tr>
            <tr>
              <td><b>③ 可能性推理</b></td>
              <td data-label="核心内容">三步做题法与力度比较 → 因果论证 → 11 种论证模型 + 一般型兜底 → 前提 / 解释 / 结论 / 评价型</td>
              <td data-label="对应章节">模块二（2.1–2.5）</td>
            </tr>
            <tr>
              <td><b>④ 定义判断</b></td>
              <td data-label="核心内容">八大核心要点 → 单/多定义拆解流程 → 选项比对与快读技巧</td>
              <td data-label="对应章节">模块三（3.1–3.2）</td>
            </tr>
          </tbody>
        </table>
        <div className="kp-meta">
          <div><b>学习方法：</b>先背通每节开头的「识别特征 + 规则公式」，再切换上方<b>自测模式</b>独立做例题，最后逐条核对分步解析。</div>
        </div>
      </Card>
    </>
  )
}
