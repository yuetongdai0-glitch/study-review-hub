import type { ReactElement } from 'react'
import {
  Block,
  BlockTitle,
  Callout,
  Example,
  ExampleAnswer,
  ExampleBody,
  ExampleHeader,
  ExampleQuestion,
  SubPoint,
} from '@/components/content'

/**
 * 二 · 7 目的关系
 *
 * @returns 该节正文。
 */
export default function S9(): ReactElement {
  return (
    <>
      <div className="sec-desc">
        判断金句：“<b>为了……而做……</b>”（手段 → 目的）。出现<b>政策提倡类举措</b>时高频考目的；二级辨析看<b>目的是否可实现</b>。
      </div>

      <Block>
        <BlockTitle>1. 含义与判断标准</BlockTitle>
        <Callout variant="key">
          <b>判断标准：</b>存在明确的主观意图，能用“<b>为了</b>”造句——前者（行为/手段）是为了后者（目的）。
        </Callout>
        <Callout variant="formula">
          <span className="formula">示例</span>　拍照：留念　促销：提高销量　种树：改善生态　精准脱贫：共同富裕
        </Callout>
        <Callout variant="tip">
          <b>命题信号：</b>出现<b>社会治理或政策提倡行为</b>（如低碳排放、轮作休耕、灾害预警），优先考虑目的关系。
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 1 · 目的关系<span className="src">2025 联考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>低碳排放：保护环境</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 候鸟迁徙：气候变化</li>
            <li><b>B.</b> 昆虫叮咬：过敏反应</li>
            <li><b>C.</b> 收集数据：调查研究</li>
            <li><b>D.</b> 滴水成冰：热胀冷缩</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">实行“低碳排放”的目的是“保护环境”→ <b>目的关系</b>（方式：目的）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>C</b> 项“收集数据”是为了开展“调查研究”，方式与目的对应完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>A</b> 项气候变化引起候鸟迁徙（因果倒装）；<b>B</b> 项昆虫叮咬导致过敏反应（因果关系）；<b>D</b> 项滴水成冰是凝固放热现象，与热胀冷缩无关。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 C</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Example>
        <ExampleHeader>
          📝 例题 2 · 三项式：两手段共指同一目的<span className="src">2024 国考</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>轮作休耕：耕地保护：严禁占用</ExampleQuestion>
          <ul className="ex-opts ex-opts-1">
            <li><b>A.</b> 植树造林：碳中和：节能减排</li>
            <li><b>B.</b> 登月计划：空间站：太空探索</li>
            <li><b>C.</b> 商品交换：国际贸易：技术服务</li>
            <li><b>D.</b> 观众评选：荣获大奖：出类拔萃</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“轮作休耕”与“严禁占用”是并列的两种手段，<b>共同服务于中间项“耕地保护”</b>（手段₁：目的：手段₂）。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>A</b> 项“植树造林”和“节能减排”都是实现中间项“碳中和”的手段，位置与结构完全一致。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>B</b> 项登月计划与空间站均是太空探索载体/工程，第 3 词才是目的；<b>C</b> 项技术服务与国际贸易有交叉/并列，第 2 词非目的；<b>D</b> 项因出类拔萃并经观众评选而荣获大奖，非两侧手段指向中间目的。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 A</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>

      <Block>
        <BlockTitle>2. 二级辨析：目的能否实现</BlockTitle>
        <SubPoint>按正常逻辑，采取的行为<b>是否真能达成</b>预期目的。</SubPoint>
        <Callout variant="formula">
          <span className="formula">不可实现</span>　刻舟：求剑　缘木：求鱼<br />
          <span className="formula">可实现</span>　围魏：救赵
        </Callout>
      </Block>

      <Example>
        <ExampleHeader>
          📝 例题 3 · 目的能否实现<span className="src">2023 河北事业单位（51%）</span>
        </ExampleHeader>
        <ExampleBody>
          <ExampleQuestion>刻舟：求剑</ExampleQuestion>
          <ul className="ex-opts">
            <li><b>A.</b> 杯水：车薪</li>
            <li><b>B.</b> 缘木：求鱼</li>
            <li><b>C.</b> 画蛇：添足</li>
            <li><b>D.</b> 围魏：救赵</li>
          </ul>
          <ExampleAnswer>
            <div className="ex-steps">
              <div className="ex-step">
                <span className="st-k">关系识别</span>
                <div className="st-v">“刻舟”是为了“求剑”（目的关系），但船已移动、标记静止，该目的<b>不可能实现</b>。</div>
              </div>
              <div className="ex-step">
                <span className="st-k">规律验证</span>
                <div className="st-v"><b>B</b> 项“缘木”是为了“求鱼”，同样方法违背客观规律、目的<b>不可能实现</b>，完美匹配。</div>
              </div>
              <div className="ex-step">
                <span className="st-k st-warn">排除干扰</span>
                <div className="st-v">
                  <b>D</b> 项“围魏”是为了“救赵”，但该计谋<b>可以实现目的</b>（与题干相反）；<b>A</b> 项“杯水车薪”强调力量微薄无济于事（非手段目的）；<b>C</b> 项“画蛇添足”强调多余行为弄巧成拙。
                </div>
              </div>
              <div className="ex-step">
                <span className="st-k st-ans">答案</span>
                <div className="st-v">
                  <span className="ans-pill">选 B</span>
                </div>
              </div>
            </div>
          </ExampleAnswer>
        </ExampleBody>
      </Example>
    </>
  )
}
