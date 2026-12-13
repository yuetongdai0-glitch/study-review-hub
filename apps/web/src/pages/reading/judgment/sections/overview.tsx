import type { ReactElement } from 'react'
import { Card } from '@/components/content'
import { JudgmentMapBoard } from '../components/LogicBoards'

/**
 * 学习地图
 *
 * @returns 该节正文。
 */
export default function S1(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        判断推理共五大题型：本页按程意 3+2 理论（14 讲）+ 夸夸刷（10 讲）+ 事业编评价专题精细拆分，涵盖<b>必然性推理、可能性推理、定义判断</b>；
        <b>图形推理</b>（<a href="#/graphic-reasoning">前往图推页</a>）与
        <b>类比推理</b>（<a href="#/analogy">前往类比页</a>）已独立成页。
      </div>

      <JudgmentMapBoard />

      <Card>
        <h3><span className="dot" style={{ background: '#c0392b' }}></span>推荐学习路线</h3>
        <table className="tight">
          <thead>
            <tr>
              <th style={{ width: '116px' }}>学习阶段</th>
              <th>对应章节</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="nowrap"><b>① 切换思维</b></td>
              <td>总纲 · 逻辑两大铁律与“有些”</td>
            </tr>
            <tr>
              <td className="nowrap"><b>② 必然性推理</b></td>
              <td>必然性①–⑤（1.1–1.11）· 四类命题、矛盾、真假话、三段论、朴素逻辑</td>
            </tr>
            <tr>
              <td className="nowrap"><b>③ 可能性推理</b></td>
              <td>可能性①–③（2.1–2.5）· 削弱加强、因果论证、11 种模型与小题型</td>
            </tr>
            <tr>
              <td className="nowrap"><b>④ 定义判断</b></td>
              <td>定义判断（3.1–3.2）· 主体思路、八大要点与单/多定义拆解</td>
            </tr>
            <tr>
              <td className="nowrap"><b>⑤ 夸夸刷提速</b></td>
              <td>夸夸刷 10 讲与事业编评价专题 · 新下反对、新套路、三大评价题型与 12 大谬误</td>
            </tr>
          </tbody>
        </table>
        <div className="kp-meta">
          <div><b>学习方法：</b>先背通每节开头的“识别特征 + 规则公式”，再切换上方<b>自测模式</b>独立做例题，最后逐条核对分步解析。</div>
        </div>
      </Card>
    </>
  )
}
