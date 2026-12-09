import type { ReactElement } from 'react'
import { Card } from '@/components/content'

/**
 * 备考节奏建议
 *
 * @returns 该节正文。
 */
export default function S8(): ReactElement {
  return (
    <>
      <Card>
        <h3><span className="dot" style={{ background: '#1e8449' }}></span>三阶段推进路线</h3>
        <table className="tight">
          <thead>
            <tr>
              <th style={{ width: '92px' }}>阶段</th>
              <th>核心动作</th>
              <th>验收标准</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>基础阶段</b></td>
              <td data-label="核心动作">按「学习地图」顺序学完三大模块；当天默写翻译口诀与矛盾表，独立重做本页例题</td>
              <td data-label="验收标准">规则不错用，能讲清每一步推导依据</td>
            </tr>
            <tr>
              <td><b>专项突破</b></td>
              <td data-label="核心动作">分题型集中刷真题（如连续刷 30 道综合推理或 30 道因果削弱），建立错题本并在周末重做</td>
              <td data-label="验收标准">3 秒内识别题型并选定解题方法</td>
            </tr>
            <tr>
              <td><b>套卷冲刺</b></td>
              <td data-label="核心动作">按考场顺序整套掐表（35–40 题控制在 35 分钟内），复盘超时题与反复错的考点</td>
              <td data-label="验收标准">形成条件反射，正确率与速度双稳定</td>
            </tr>
          </tbody>
        </table>
        <h4>日常高回报训练动作</h4>
        <ul>
          <li><b>命题与矛盾：</b>每天 2 分钟默写四组核心矛盾（且↔或、A→B↔A且非B、所有是↔有些非、所有非↔有些是），练到条件反射。</li>
          <li><b>综合推理 / 真假话：</b>每天 5 题，动笔前先花 3 秒判定走「确定信息 / 数量限定 / 套路 / 一找二绕三回」哪条路。</li>
          <li><b>加强削弱：</b>先遮住选项，读完题干自己口头说出 1 句预设答案，再去选项里找匹配项。</li>
          <li><b>定义判断：</b>强迫自己用笔划出不超过 4 个核心词（主体、方式、条件、结果），先排明显不符项。</li>
          <li><b>有效复盘：</b>错题不背答案，只记录两件事——「这题属于哪个模型」「我在哪一步看偏了」。</li>
        </ul>
      </Card>
    </>
  )
}
